import { Amplify } from "aws-amplify";
import { generateClient } from "aws-amplify/data";
import type { AppSyncResolverHandler } from "aws-lambda";
import type { Schema } from "../../data/resource";
import { getAmplifyDataClientConfig } from "@aws-amplify/backend/function/runtime";
import { env } from "$amplify/env/recordAdminAuditLog";

type Args = {
  action: string;
  entityType: string;
  entityId: string;
  entityName: string;
  oldValues?: string | null;
  newValues?: string | null;
  metadata?: string | null;
};

const { resourceConfig, libraryOptions } =
  await getAmplifyDataClientConfig(env);
Amplify.configure(resourceConfig, libraryOptions);
const client = generateClient<Schema>();

const jsonValue = (value?: string | null) => {
  if (!value) return null;
  if (value.length > 20_000) throw new Error("Audit details are too large.");
  try {
    JSON.parse(value);
  } catch {
    throw new Error("Audit details must be valid JSON.");
  }
  return value;
};

export const handler: AppSyncResolverHandler<
  Args,
  Schema["AdminAuditLog"]["type"]
> = async (event) => {
  const identity = event.identity;
  if (!identity || !("claims" in identity)) {
    throw new Error("Unauthorized: authenticated admin identity required.");
  }

  const claims = identity.claims;
  const rawGroups = claims["cognito:groups"];
  const groups = Array.isArray(rawGroups)
    ? rawGroups
    : typeof rawGroups === "string"
      ? rawGroups.split(",")
      : [];
  if (!groups.includes("ADMIN"))
    throw new Error("Forbidden: ADMIN access required.");

  const actorId = String(claims.sub ?? "");
  if (!actorId) throw new Error("Admin identity is missing a subject.");
  const { data: actor } = await client.models.NearFixUser.get(
    { id: actorId },
    { authMode: "iam" },
  );
  const headers = event.request?.headers ?? {};
  const header = (name: string) => {
    const key = Object.keys(headers).find(
      (candidate) => candidate.toLowerCase() === name,
    );
    return key ? String(headers[key]).slice(0, 1000) : null;
  };
  const args = event.arguments;
  if (!args.action || !args.entityType || !args.entityId || !args.entityName) {
    throw new Error("Action and target details are required.");
  }
  const allowedActions: Record<string, string[]> = {
    USER: [
      "USER_SUSPENDED",
      "USER_ACTIVATED",
      "USER_STATUS_UPDATED",
      "USER_ROLE_UPDATED",
    ],
    PROVIDER: [
      "PROVIDER_APPROVED",
      "PROVIDER_REJECTED",
      "PROVIDER_PENDING",
      "PROVIDER_AREA_UPDATED",
    ],
    BOOKING: ["BOOKING_STATUS_UPDATED"],
    CATEGORY: ["CATEGORY_CREATED", "CATEGORY_UPDATED"],
    SERVICE: ["SERVICE_UPDATED"],
    CONTENT: [
      "CONTENT_CREATED",
      "CONTENT_EDITED",
      "CONTENT_PUBLISHED",
      "CONTENT_UNPUBLISHED",
      "CONTENT_DELETED",
    ],
    BANNER: [
      "BANNER_CREATED",
      "BANNER_EDITED",
      "BANNER_PUBLISHED",
      "BANNER_UNPUBLISHED",
      "BANNER_DELETED",
    ],
    REVIEW: ["REVIEW_DELETED"],
    SUPPORT: ["SUPPORT_TICKET_UPDATED"],
    PROMOTION: ["PROMOTION_CREATED", "PROMOTION_UPDATED", "PROMOTION_DELETED"],
  };
  if (!allowedActions[args.entityType]?.includes(args.action)) {
    throw new Error("This audit action is not allowed.");
  }

  const { data, errors } = await client.models.AdminAuditLog.create(
    {
      actorId,
      actorName:
        actor?.name ||
        String(claims["cognito:username"] ?? claims.username ?? "Admin"),
      action: args.action.slice(0, 120),
      entityType: args.entityType.slice(0, 80),
      entityId: args.entityId.slice(0, 200),
      entityName: args.entityName.slice(0, 300),
      oldValues: jsonValue(args.oldValues),
      newValues: jsonValue(args.newValues),
      metadata: jsonValue(args.metadata),
      ipAddress: header("x-forwarded-for"),
      userAgent: header("user-agent"),
    },
    { authMode: "iam" },
  );
  if (errors?.length)
    throw new Error(errors.map(({ message }) => message).join("; "));
  if (!data) throw new Error("Audit record was not saved.");
  return data;
};
