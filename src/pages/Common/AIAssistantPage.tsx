import { useState } from "react";
import { useCurrentUser } from "@/context/UserContext";
import { Link } from "react-router-dom";
import { ClipboardList, Copy } from "lucide-react";
import CommonPageHeader from "@/components/Pages/COMMONPAGES/Shared/CommonPageHeader";
import {
  prepareServiceRequest,
  type ServiceRequestDraft,
} from "@/lib/requestHelper";
const categories = [
  "Plumbing",
  "Electrical",
  "Cleaning",
  "Carpentry",
  "Painting",
  "Appliance repair",
  "HVAC",
  "Other",
];
export default function AIAssistantPage() {
  const { role } = useCurrentUser();
  const [input, setInput] = useState<ServiceRequestDraft>({
    service: "Plumbing",
    problem: "",
    area: "",
    urgency: "Flexible",
    accessNotes: "",
  });
  const [summary, setSummary] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const change = <K extends keyof ServiceRequestDraft>(
    key: K,
    value: ServiceRequestDraft[K],
  ) => {
    setInput((previous) => ({ ...previous, [key]: value }));
    setSummary("");
    setCopied(false);
  };
  return (
    <section className="mx-auto max-w-3xl space-y-5 text-[var(--text)]">
      <CommonPageHeader
        icon={<ClipboardList size={20} />}
        title="Service request helper"
        description="Prepare a clear request for a nearby provider. No AI diagnosis or external service is connected."
      />
      <form
        className="space-y-4 rounded-2xl border border-line bg-[var(--panel)] p-5"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            setSummary(prepareServiceRequest(input));
            setError("");
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Please check your details.",
            );
          }
        }}
      >
        <label className="block space-y-1 text-sm font-medium">
          Service
          <select
            value={input.service}
            onChange={(event) => change("service", event.target.value)}
            className="w-full rounded-xl border border-line bg-[var(--panel)] p-3"
          >
            {categories.map((category) => (
              <option key={category}>{category}</option>
            ))}
          </select>
        </label>
        <label className="block space-y-1 text-sm font-medium">
          Describe the issue
          <textarea
            value={input.problem}
            onChange={(event) => change("problem", event.target.value)}
            rows={4}
            maxLength={2000}
            required
            className="w-full rounded-xl border border-line bg-[var(--panel)] p-3"
          />
        </label>
        <label className="block space-y-1 text-sm font-medium">
          Neighborhood or area
          <input
            value={input.area}
            onChange={(event) => change("area", event.target.value)}
            maxLength={100}
            required
            className="w-full rounded-xl border border-line bg-[var(--panel)] p-3"
          />
        </label>
        <label className="block space-y-1 text-sm font-medium">
          Timing
          <select
            value={input.urgency}
            onChange={(event) =>
              change(
                "urgency",
                event.target.value as ServiceRequestDraft["urgency"],
              )
            }
            className="w-full rounded-xl border border-line bg-[var(--panel)] p-3"
          >
            <option>Flexible</option>
            <option>Soon</option>
            <option>Today</option>
          </select>
        </label>
        <label className="block space-y-1 text-sm font-medium">
          Access notes (optional)
          <textarea
            value={input.accessNotes}
            onChange={(event) => change("accessNotes", event.target.value)}
            maxLength={400}
            className="w-full rounded-xl border border-line bg-[var(--panel)] p-3"
          />
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-600">
            {error}
          </p>
        )}
        <button className="rounded-xl bg-primary px-5 py-2 text-white">
          Prepare request
        </button>
      </form>
      {summary && (
        <div className="space-y-3 rounded-2xl border border-line bg-[var(--panel)] p-5">
          <h2 className="font-semibold">Your request draft</h2>
          <pre className="whitespace-pre-wrap rounded-xl bg-panel-soft p-4 font-sans text-sm">
            {summary}
          </pre>
          <div className="flex gap-3">
            <button
              onClick={() =>
                void navigator.clipboard
                  .writeText(summary)
                  .then(() => setCopied(true))
                  .catch(() =>
                    setError("Copy is unavailable; select the text manually."),
                  )
              }
              className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2"
            >
              <Copy size={16} />
              {copied ? "Copied" : "Copy request"}
            </button>
            <Link
              to={
                role?.includes("PROVIDER") ? "/provider" : "/service-providers"
              }
              className="rounded-xl bg-primary px-4 py-2 text-white"
            >
              {role?.includes("PROVIDER")
                ? "Back to dashboard"
                : "Find a provider"}
            </Link>
          </div>
        </div>
      )}
    </section>
  );
}
