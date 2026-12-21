import { useEffect, useState, type FormEvent } from "react";
import { ArrowLeft, CheckCircle2, Save } from "lucide-react";
import { Link } from "react-router-dom";
import { useProvider } from "@/context/ProviderContext";
import { useCurrentUser } from "@/context/UserContext";
import { useUpdateMyProviderProfile } from "@/data/PROVIDER/ProviderMutation";
import ProviderPageSkeleton from "./ProviderSkeleton/ProviderPageSkeleton";

export default function RegistrationPage() {
  const { currentProvider, loading } = useProvider();
  const { currentUser } = useCurrentUser();
  const updateProfile = useUpdateMyProviderProfile(currentUser?.id);
  const [businessName, setBusinessName] = useState("");
  const [serviceArea, setServiceArea] = useState("");
  const [bio, setBio] = useState("");
  const [experience, setExperience] = useState("");
  const [availabilityStatus, setAvailabilityStatus] = useState<
    "ONLINE" | "OFFLINE" | "BUSY"
  >("OFFLINE");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!currentProvider) return;
    setBusinessName(currentProvider.businessName ?? "");
    setServiceArea(currentProvider.serviceArea ?? "");
    setBio(currentProvider.bio ?? "");
    setExperience(currentProvider.experience ?? "");
    setAvailabilityStatus(currentProvider.availabilityStatus ?? "OFFLINE");
  }, [currentProvider]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(false);
    try {
      await updateProfile.mutateAsync({
        businessName: businessName.trim(),
        serviceArea: serviceArea.trim(),
        bio: bio.trim(),
        experience: experience.trim(),
        availabilityStatus,
      });
      setSaved(true);
    } catch {
      // MutationCache reports the failure through a toast.
    }
  };

  if (loading && !currentProvider) return <ProviderPageSkeleton />;

  return (
    <section className="mx-auto max-w-[960px] space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      <Link
        to="/provider"
        className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
      >
        <ArrowLeft size={16} /> Back to dashboard
      </Link>
      <header>
        <p className="text-sm font-medium text-primary">Provider workspace</p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">
          Provider profile setup
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Keep your public business details and availability up to date.
        </p>
      </header>

      {saved && (
        <p className="flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 text-sm text-emerald-700 dark:text-emerald-300">
          <CheckCircle2 size={17} /> Profile saved successfully.
        </p>
      )}

      {!currentProvider && !loading ? (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 text-sm">
          Your approved provider profile could not be found. Contact support if
          you believe this is an error.
        </div>
      ) : (
        <form
          onSubmit={(event) => void submit(event)}
          className="space-y-5 rounded-2xl border border-[var(--line)] bg-[var(--panel)] p-5 md:p-7"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-1.5 text-sm font-medium">
              Business name
              <input
                required
                maxLength={100}
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2.5 font-normal outline-none focus:border-primary"
              />
            </label>
            <label className="space-y-1.5 text-sm font-medium">
              Service area
              <input
                required
                maxLength={120}
                value={serviceArea}
                onChange={(event) => setServiceArea(event.target.value)}
                placeholder="City or neighborhoods you serve"
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2.5 font-normal outline-none focus:border-primary"
              />
            </label>
            <label className="space-y-1.5 text-sm font-medium">
              Experience
              <input
                maxLength={100}
                value={experience}
                onChange={(event) => setExperience(event.target.value)}
                placeholder="e.g. 5 years"
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2.5 font-normal outline-none focus:border-primary"
              />
            </label>
            <label className="space-y-1.5 text-sm font-medium">
              Availability
              <select
                value={availabilityStatus}
                onChange={(event) =>
                  setAvailabilityStatus(
                    event.target.value as "ONLINE" | "OFFLINE" | "BUSY",
                  )
                }
                className="w-full rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2.5 font-normal outline-none focus:border-primary"
              >
                <option value="ONLINE">Available for requests</option>
                <option value="BUSY">Busy</option>
                <option value="OFFLINE">Unavailable</option>
              </select>
            </label>
          </div>
          <label className="block space-y-1.5 text-sm font-medium">
            About your business
            <textarea
              rows={5}
              maxLength={1200}
              value={bio}
              onChange={(event) => setBio(event.target.value)}
              placeholder="Describe your work, specialties, and what customers can expect."
              className="w-full resize-y rounded-xl border border-[var(--line)] bg-[var(--panel)] px-3 py-2.5 font-normal outline-none focus:border-primary"
            />
            <span className="block text-right text-xs font-normal text-[var(--muted)]">
              {bio.length}/1200
            </span>
          </label>
          <div className="flex justify-end border-t border-[var(--line)] pt-4">
            <button
              type="submit"
              disabled={updateProfile.isPending || !currentProvider}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              <Save size={16} />
              {updateProfile.isPending ? "Saving…" : "Save profile"}
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
