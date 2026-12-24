export default function QueryError({
  message = "Unable to load this information.",
  retry,
}: {
  message?: string;
  retry: () => void;
}) {
  return (
    <div
      role="alert"
      className="space-y-3 rounded-2xl border border-line bg-[var(--panel)] p-5 text-[var(--text)]"
    >
      <p>{message}</p>
      <button
        type="button"
        onClick={retry}
        className="rounded-lg border border-line px-4 py-2 text-sm font-medium text-primary"
      >
        Retry
      </button>
    </div>
  );
}
