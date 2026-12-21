import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Eye,
  ImagePlus,
  Megaphone,
  Pencil,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import AdminPageHeader from "@/components/Pages/ADMIN/Shared/AdminPageHeader";
import {
  useDeleteAdminContent,
  useSaveAdminContent,
  useUploadContentBanner,
} from "@/data/ADMIN/ContentMutation";
import {
  getContentBannerUrl,
  type AdminContentInput,
  type ContentPlacement,
  type ContentStatus,
} from "@/data/ADMIN/ContentServices";
import { useAdminContent } from "@/data/ADMIN/ContentQueries";
import { sanitizeContentHtml } from "@/lib/sanitizeContentHtml";
import Loader from "@/components/common/Loader";

type ContentRecord = NonNullable<
  ReturnType<typeof useAdminContent>["data"]
>[number];
type EditorState = Omit<AdminContentInput, "id"> & { id?: string };
const blankEditor: EditorState = {
  title: "",
  summary: "",
  bodyHtml: "",
  bannerImage: "",
  placement: "HOMEPAGE_CONTENT",
  status: "DRAFT",
  scheduledAt: "",
};

function RichTextEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const editor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (editor.current && editor.current.dataset.initialized !== "true") {
      editor.current.innerHTML = sanitizeContentHtml(value);
      editor.current.dataset.initialized = "true";
    }
  }, [value]);
  const format = (command: string, commandValue?: string) => {
    editor.current?.focus();
    document.execCommand(command, false, commandValue);
    onChange(editor.current?.innerHTML ?? "");
  };
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--panel)]">
      <div className="flex flex-wrap gap-1 border-b border-[var(--line)] p-2">
        {[
          ["bold", "Bold"],
          ["italic", "Italic"],
          ["underline", "Underline"],
          ["formatBlock", "Heading"],
        ].map(([command, label]) => (
          <button
            key={command}
            type="button"
            onClick={() =>
              format(command, command === "formatBlock" ? "h2" : undefined)
            }
            className="rounded-lg border border-[var(--line)] px-3 py-1.5 text-xs font-medium hover:bg-panel-soft"
          >
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => format("insertUnorderedList")}
          className="rounded-lg border border-[var(--line)] px-3 py-1.5 text-xs font-medium hover:bg-panel-soft"
        >
          Bullets
        </button>
        <button
          type="button"
          onClick={() => {
            const href = window.prompt("Link URL");
            if (href && /^https?:\/\//i.test(href)) format("createLink", href);
          }}
          className="rounded-lg border border-[var(--line)] px-3 py-1.5 text-xs font-medium hover:bg-panel-soft"
        >
          Link
        </button>
      </div>
      <div
        ref={editor}
        contentEditable
        suppressContentEditableWarning
        onInput={(event) => onChange(event.currentTarget.innerHTML)}
        className="min-h-40 space-y-2 p-4 text-sm leading-6 outline-none empty:before:text-[var(--muted)] empty:before:content-['Write_your_content...']"
      />
    </div>
  );
}

function BannerImage({
  path,
  alt,
  className,
}: {
  path: string;
  alt: string;
  className?: string;
}) {
  const { data: url } = useQuery({
    queryKey: ["content-banner-url", path],
    queryFn: () => getContentBannerUrl(path),
    enabled: Boolean(path),
    staleTime: 45 * 60 * 1000,
  });
  if (!url)
    return (
      <div
        className={`grid place-items-center bg-panel-soft text-[var(--muted)] ${className ?? ""}`}
      >
        <ImagePlus size={24} />
      </div>
    );
  return <img src={url} alt={alt} className={className} />;
}

export default function ContentManagement() {
  const { data: content = [], isLoading } = useAdminContent();
  const save = useSaveAdminContent();
  const remove = useDeleteAdminContent();
  const upload = useUploadContentBanner();
  const [editor, setEditor] = useState<EditorState | null>(null);
  const [preview, setPreview] = useState<EditorState | null>(null);
  const [message, setMessage] = useState("");
  const [filter, setFilter] = useState<"ALL" | ContentStatus>("ALL");

  const startEditing = (item?: ContentRecord) => {
    setMessage("");
    setEditor(
      item
        ? {
            id: item.id,
            title: item.title,
            summary: item.summary ?? "",
            bodyHtml: item.bodyHtml ?? "",
            bannerImage: item.bannerImage ?? "",
            placement: item.placement,
            status: item.status,
            scheduledAt: item.scheduledAt
              ? new Date(item.scheduledAt).toISOString().slice(0, 16)
              : "",
          }
        : { ...blankEditor },
    );
  };

  const saveContent = async (status: ContentStatus) => {
    if (!editor) return;
    if (!editor.title.trim()) {
      setMessage("Add a title before saving.");
      return;
    }
    if (status === "SCHEDULED" && !editor.scheduledAt) {
      setMessage("Choose a publish date and time first.");
      return;
    }
    setMessage("");
    try {
      await save.mutateAsync({
        ...editor,
        status,
        scheduledAt: editor.scheduledAt
          ? new Date(editor.scheduledAt).toISOString()
          : null,
      });
      setEditor(null);
      setMessage(
        status === "PUBLISHED"
          ? "Content published to the customer homepage."
          : status === "SCHEDULED"
            ? "Content scheduled."
            : "Draft saved.",
      );
    } catch {
      // MutationCache reports save failures through a toast.
    }
  };

  const deleteContent = async (item: ContentRecord) => {
    if (!window.confirm(`Delete “${item.title}”?`)) return;
    setMessage("");
    try {
      await remove.mutateAsync(item.id);
      setMessage("Content deleted.");
    } catch {
      // MutationCache reports delete failures through a toast.
    }
  };

  const visibleContent =
    filter === "ALL"
      ? content
      : content.filter((item) => item.status === filter);

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Content & Banners"
        description="Create homepage content, schedule campaigns, and preview customer placements."
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {(["ALL", "DRAFT", "SCHEDULED", "PUBLISHED"] as const).map(
            (state) => (
              <button
                key={state}
                onClick={() => setFilter(state)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium ${filter === state ? "bg-primary text-white" : "border border-line bg-[var(--panel)] text-[var(--muted)]"}`}
              >
                {state === "ALL"
                  ? "All"
                  : state[0] + state.slice(1).toLowerCase()}
              </button>
            ),
          )}
        </div>
        <button
          onClick={() => startEditing()}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white"
        >
          <Plus size={16} />
          New content
        </button>
      </div>
      {message && (
        <p
          role="status"
          className="rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-primary"
        >
          {message}
        </p>
      )}
      {isLoading ? (
        <Loader label="Loading content..." />
      ) : visibleContent.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-line bg-[var(--panel)] px-6 py-14 text-center">
          <Megaphone className="mx-auto text-primary" />
          <h2 className="mt-3 font-semibold">No content yet</h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Create a draft or publish your first homepage banner.
          </p>
        </section>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {visibleContent.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-line bg-[var(--panel)] shadow-sm"
            >
              {item.bannerImage && (
                <BannerImage
                  path={item.bannerImage}
                  alt={item.title}
                  className="h-40 w-full object-cover"
                />
              )}
              <div className="space-y-3 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                      {item.placement === "HOMEPAGE_BANNER"
                        ? "Homepage banner"
                        : "Homepage content"}
                    </span>
                    <h2 className="mt-1 text-lg font-semibold">{item.title}</h2>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${item.status === "PUBLISHED" ? "bg-emerald-500/10 text-emerald-700" : item.status === "SCHEDULED" ? "bg-amber-500/10 text-amber-700" : "bg-panel-soft text-[var(--muted)]"}`}
                  >
                    {item.status.toLowerCase()}
                  </span>
                </div>
                {item.summary && (
                  <p className="line-clamp-2 text-sm text-[var(--muted)]">
                    {item.summary}
                  </p>
                )}
                {item.status === "SCHEDULED" && item.scheduledAt && (
                  <p className="text-xs text-[var(--muted)]">
                    Scheduled for {new Date(item.scheduledAt).toLocaleString()}
                  </p>
                )}
                <div className="flex flex-wrap gap-2 border-t border-line pt-3">
                  <button
                    onClick={() =>
                      setPreview({
                        id: item.id,
                        title: item.title,
                        summary: item.summary ?? "",
                        bodyHtml: item.bodyHtml ?? "",
                        bannerImage: item.bannerImage ?? "",
                        placement: item.placement,
                        status: item.status,
                        scheduledAt: item.scheduledAt ?? "",
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm"
                  >
                    <Eye size={15} />
                    Preview
                  </button>
                  <button
                    onClick={() => startEditing(item)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm"
                  >
                    <Pencil size={15} />
                    Edit
                  </button>
                  <button
                    onClick={() => void deleteContent(item)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/30 px-3 py-2 text-sm text-rose-700"
                  >
                    <Trash2 size={15} />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {editor && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/45 p-3 backdrop-blur-sm sm:p-6">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="content-editor-title"
            className="mx-auto my-4 max-w-3xl rounded-2xl border border-line bg-[var(--panel)] shadow-2xl"
          >
            <header className="flex items-center justify-between border-b border-line px-5 py-4">
              <div>
                <h2 id="content-editor-title" className="text-lg font-semibold">
                  {editor.id ? "Edit content" : "Create content"}
                </h2>
                <p className="text-xs text-[var(--muted)]">
                  Drafts are visible only to admins.
                </p>
              </div>
              <button onClick={() => setEditor(null)} aria-label="Close editor">
                <X />
              </button>
            </header>
            <div className="space-y-4 p-5">
              <label className="block space-y-1.5 text-sm font-medium">
                Title
                <input
                  required
                  value={editor.title}
                  onChange={(event) =>
                    setEditor({ ...editor, title: event.target.value })
                  }
                  className="w-full rounded-xl border border-line bg-[var(--panel)] px-3 py-2.5"
                  placeholder="A helpful headline"
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium">
                Short summary
                <textarea
                  value={editor.summary}
                  onChange={(event) =>
                    setEditor({ ...editor, summary: event.target.value })
                  }
                  rows={2}
                  className="w-full rounded-xl border border-line bg-[var(--panel)] px-3 py-2.5"
                  placeholder="A short introduction for customers"
                />
              </label>
              <label className="block space-y-1.5 text-sm font-medium">
                Placement
                <select
                  value={editor.placement}
                  onChange={(event) =>
                    setEditor({
                      ...editor,
                      placement: event.target.value as ContentPlacement,
                    })
                  }
                  className="w-full rounded-xl border border-line bg-[var(--panel)] px-3 py-2.5"
                >
                  <option value="HOMEPAGE_BANNER">
                    Customer homepage banner
                  </option>
                  <option value="HOMEPAGE_CONTENT">
                    Customer homepage content
                  </option>
                </select>
              </label>
              <div className="space-y-2">
                <span className="text-sm font-medium">Rich-text content</span>
                <RichTextEditor
                  value={editor.bodyHtml}
                  onChange={(bodyHtml) =>
                    setEditor((current) =>
                      current ? { ...current, bodyHtml } : current,
                    )
                  }
                />
              </div>
              <div className="space-y-2">
                <span className="text-sm font-medium">Banner image</span>
                <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-line px-4 py-3 text-sm hover:bg-panel-soft">
                  <ImagePlus size={17} className="text-primary" />
                  {upload.isPending
                    ? "Uploading…"
                    : "Upload image (up to 8 MB)"}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    disabled={upload.isPending}
                    onChange={async (event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      setMessage("");
                      try {
                        const path = await upload.mutateAsync(file);
                        setEditor((current) =>
                          current ? { ...current, bannerImage: path } : current,
                        );
                      } catch {
                        // MutationCache reports upload failures through a toast.
                      }
                    }}
                  />
                </label>
                {editor.bannerImage && (
                  <div className="flex items-center gap-3">
                    <BannerImage
                      path={editor.bannerImage}
                      alt="Banner preview"
                      className="h-20 w-32 rounded-lg object-cover"
                    />
                    <button
                      onClick={() => setEditor({ ...editor, bannerImage: "" })}
                      className="text-sm text-rose-700"
                    >
                      Remove image
                    </button>
                  </div>
                )}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="space-y-1.5 text-sm font-medium">
                  Status
                  <select
                    value={editor.status}
                    onChange={(event) =>
                      setEditor({
                        ...editor,
                        status: event.target.value as ContentStatus,
                      })
                    }
                    className="w-full rounded-xl border border-line bg-[var(--panel)] px-3 py-2.5"
                  >
                    <option value="DRAFT">Draft</option>
                    <option value="SCHEDULED">Scheduled</option>
                    <option value="PUBLISHED">Published</option>
                  </select>
                </label>
                {editor.status === "SCHEDULED" && (
                  <label className="space-y-1.5 text-sm font-medium">
                    Publish at
                    <input
                      type="datetime-local"
                      value={editor.scheduledAt ?? ""}
                      min={new Date().toISOString().slice(0, 16)}
                      onChange={(event) =>
                        setEditor({
                          ...editor,
                          scheduledAt: event.target.value,
                        })
                      }
                      className="w-full rounded-xl border border-line bg-[var(--panel)] px-3 py-2.5"
                    />
                  </label>
                )}
              </div>
              <div className="flex flex-wrap justify-between gap-2 border-t border-line pt-4">
                <button
                  onClick={() => setPreview(editor)}
                  className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-medium"
                >
                  <Eye size={16} />
                  Preview
                </button>
                <div className="flex flex-wrap gap-2">
                  <button
                    disabled={save.isPending || upload.isPending}
                    onClick={() => void saveContent("DRAFT")}
                    className="rounded-xl border border-line px-4 py-2.5 text-sm font-medium disabled:opacity-50"
                  >
                    Save draft
                  </button>
                  <button
                    disabled={save.isPending || upload.isPending}
                    onClick={() =>
                      void saveContent(
                        editor.status === "SCHEDULED"
                          ? "SCHEDULED"
                          : "PUBLISHED",
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
                  >
                    <Save size={16} />
                    {save.isPending
                      ? "Saving…"
                      : editor.status === "SCHEDULED"
                        ? "Schedule"
                        : "Publish"}
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
      {preview && (
        <div className="fixed inset-0 z-[60] overflow-y-auto bg-black/45 p-3 backdrop-blur-sm sm:p-6">
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="content-preview-title"
            className="mx-auto my-8 max-w-3xl overflow-hidden rounded-2xl bg-[var(--panel)] shadow-2xl"
          >
            <div className="flex justify-end p-3">
              <button
                onClick={() => setPreview(null)}
                aria-label="Close preview"
              >
                <X />
              </button>
            </div>
            {preview.bannerImage && (
              <BannerImage
                path={preview.bannerImage}
                alt={preview.title}
                className="max-h-80 w-full object-cover"
              />
            )}
            <article className="space-y-4 p-6">
              <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                Customer homepage preview
              </span>
              <h2 id="content-preview-title" className="text-3xl font-semibold">
                {preview.title || "Untitled content"}
              </h2>
              {preview.summary && (
                <p className="text-lg text-[var(--muted)]">{preview.summary}</p>
              )}
              <div
                className="prose max-w-none text-[var(--text)]"
                dangerouslySetInnerHTML={{
                  __html: sanitizeContentHtml(preview.bodyHtml),
                }}
              />
            </article>
          </section>
        </div>
      )}
    </div>
  );
}
