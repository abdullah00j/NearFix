import { getUrl, uploadData } from "aws-amplify/storage";
import { client } from "@/lib/amplify";
import { throwModelErrors } from "@/lib/errors";
import { recordAdminAuditLog } from "./AuditLogServices";

export type ContentStatus = "DRAFT" | "SCHEDULED" | "PUBLISHED";
export type ContentPlacement = "HOMEPAGE_BANNER" | "HOMEPAGE_CONTENT";
export type AdminContentInput = {
  id?: string;
  title: string;
  summary: string;
  bodyHtml: string;
  bannerImage: string;
  placement: ContentPlacement;
  status: ContentStatus;
  scheduledAt?: string | null;
};

export async function listAdminContent() {
  const { data, errors } = await client.models.AdminContent.list({
    limit: 500,
  });
  throwModelErrors(errors, "Unable to load content.");
  return (data ?? [])
    .filter((item) => item !== null)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function saveAdminContent(input: AdminContentInput) {
  const previousResult = input.id
    ? await client.models.AdminContent.get({ id: input.id })
    : null;
  if (previousResult)
    throwModelErrors(
      previousResult.errors,
      "Unable to load content before editing.",
    );
  const previous = previousResult?.data;
  const fields = {
    title: input.title.trim(),
    summary: input.summary.trim() || null,
    bodyHtml: input.bodyHtml || null,
    bannerImage: input.bannerImage || null,
    placement: input.placement,
    status: input.status,
    scheduledAt:
      input.status === "SCHEDULED" ? input.scheduledAt || null : null,
  };
  const result = input.id
    ? await client.models.AdminContent.update({
        id: input.id,
        ...fields,
      } as unknown as Parameters<typeof client.models.AdminContent.update>[0])
    : await client.models.AdminContent.create(
        fields as unknown as Parameters<
          typeof client.models.AdminContent.create
        >[0],
      );
  throwModelErrors(result.errors, "Unable to save content.");
  if (result.data?.status === "PUBLISHED") await publishContent(result.data);
  else if (input.id) await removePublishedContent(input.id);
  if (result.data) {
    const eventType =
      input.status === "PUBLISHED" && previous?.status !== "PUBLISHED"
        ? "PUBLISHED"
        : input.status !== "PUBLISHED" && previous?.status === "PUBLISHED"
          ? "UNPUBLISHED"
          : previous
            ? "EDITED"
            : "CREATED";
    const entityType =
      result.data.placement === "HOMEPAGE_BANNER" ? "BANNER" : "CONTENT";
    await recordAdminAuditLog({
      action: `${entityType}_${eventType}`,
      entityType,
      entityId: result.data.id,
      entityName: result.data.title,
      oldValues: previous
        ? {
            title: previous.title,
            status: previous.status,
            placement: previous.placement,
            summary: previous.summary,
          }
        : undefined,
      newValues: {
        title: result.data.title,
        status: result.data.status,
        placement: result.data.placement,
        summary: result.data.summary,
      },
    });
  }
  return result.data;
}

export async function deleteAdminContent(id: string) {
  const previousResult = await client.models.AdminContent.get({ id });
  throwModelErrors(
    previousResult.errors,
    "Unable to load content before deleting.",
  );
  const previous = previousResult.data;
  await removePublishedContent(id);
  const { data, errors } = await client.models.AdminContent.delete({ id });
  throwModelErrors(errors, "Unable to delete content.");
  if (previous) {
    const entityType =
      previous.placement === "HOMEPAGE_BANNER" ? "BANNER" : "CONTENT";
    await recordAdminAuditLog({
      action: `${entityType}_DELETED`,
      entityType,
      entityId: id,
      entityName: previous.title,
      oldValues: {
        title: previous.title,
        status: previous.status,
        placement: previous.placement,
      },
    });
  }
  return data;
}

export async function uploadContentBanner(file: File) {
  if (!file.type.startsWith("image/")) throw new Error("Choose an image file.");
  if (file.size > 8 * 1024 * 1024)
    throw new Error("Banner images must be 8 MB or smaller.");
  const safeName = encodeURIComponent(
    file.name.replace(/[^a-zA-Z0-9._-]/g, "-"),
  );
  const path = `content-banners/${crypto.randomUUID()}-${safeName}`;
  await uploadData({ path, data: file, options: { contentType: file.type } })
    .result;
  return path;
}

export async function getContentBannerUrl(path: string) {
  if (/^https?:\/\//i.test(path)) return path;
  const { url } = await getUrl({ path, options: { expiresIn: 60 * 60 } });
  return url.toString();
}

async function publishContent(item: {
  id: string;
  title: string;
  summary?: string | null;
  bodyHtml?: string | null;
  bannerImage?: string | null;
  placement: ContentPlacement;
}) {
  const { data: matches, errors: listErrors } =
    await client.models.PublishedContent.list({
      filter: { sourceId: { eq: item.id } },
      limit: 10,
      authMode: "userPool",
    });
  throwModelErrors(listErrors, "Unable to update published content.");
  const existing = matches?.find((record) => record !== null);
  const fields = {
    sourceId: item.id,
    title: item.title,
    summary: item.summary ?? null,
    bodyHtml: item.bodyHtml ?? null,
    bannerImage: item.bannerImage ?? null,
    placement: item.placement,
    publishedAt: new Date().toISOString(),
  };
  const result = existing
    ? await client.models.PublishedContent.update(
        { id: existing.id, ...fields } as unknown as Parameters<
          typeof client.models.PublishedContent.update
        >[0],
        { authMode: "userPool" },
      )
    : await client.models.PublishedContent.create(
        { id: item.id, ...fields } as unknown as Parameters<
          typeof client.models.PublishedContent.create
        >[0],
        { authMode: "userPool" },
      );
  throwModelErrors(result.errors, "Unable to publish content.");
}

async function removePublishedContent(sourceId: string) {
  const { data, errors } = await client.models.PublishedContent.list({
    filter: { sourceId: { eq: sourceId } },
    limit: 100,
    authMode: "userPool",
  });
  throwModelErrors(errors, "Unable to remove published content.");
  await Promise.all(
    (data ?? [])
      .filter((item) => item !== null)
      .map(async (item) => {
        const result = await client.models.PublishedContent.delete(
          { id: item.id },
          { authMode: "userPool" },
        );
        throwModelErrors(result.errors, "Unable to remove published content.");
      }),
  );
}
