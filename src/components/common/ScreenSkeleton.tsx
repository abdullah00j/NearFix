export default function ScreenSkeleton({
  label = "Loading…",
  rows = 3,
}: {
  label?: string;
  rows?: number;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="space-y-3"
    >
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }, (_, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="motion-safe:animate-pulse rounded-2xl border border-line bg-[var(--panel)] p-5"
        >
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-panel-soft" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-2/5 rounded bg-panel-soft" />
              <div className="h-3 w-3/5 rounded bg-panel-soft" />
            </div>
            <div className="h-8 w-20 rounded-lg bg-panel-soft" />
          </div>
          <div className="mt-4 h-3 w-4/5 rounded bg-panel-soft" />
        </div>
      ))}
    </div>
  );
}
