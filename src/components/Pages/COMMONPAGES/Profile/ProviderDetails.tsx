import { useProvider } from "@/context/ProviderContext";
import ProviderDetailField from "./ProviderDetailField";
import ProviderDocument from "./ProviderDocument";
import { formatDate } from "@/pages/Admin/adminFormat";
import Loader from "@/components/common/Loader";

type ProviderRecord = NonNullable<
  ReturnType<typeof useProvider>["currentProvider"]
>;

function ProviderDetails({
  provider,
  loading,
}: {
  provider: ProviderRecord | null;
  loading: boolean;
}) {

  return (
    <section className="mt-10 border-t border-slate-200 pt-10 dark:border-[#303030]">
      <h2 className="text-lg font-medium text-slate-900 dark:text-slate-100">
        Provider details
      </h2>
      {loading ? (
        <Loader label="Loading provider details..." />
      ) : !provider ? (
        <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
          No provider profile was found.
        </p>
      ) : (
        <>
          <dl className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <ProviderDetailField
              label="Business name"
              value={provider.businessName}
            />
            <ProviderDetailField
              label="Availability"
              value={provider.availabilityStatus}
            />
            <ProviderDetailField
              label="Verification status"
              value={provider.verificationStatus}
            />
            <ProviderDetailField label="Service area" value={provider.serviceArea} />
            <ProviderDetailField label="Experience" value={provider.experience} />
            <ProviderDetailField label="CNIC name" value={provider.CNICNAME} />
            <ProviderDetailField label="CNIC number" value={provider.CNICNumber} />
            <ProviderDetailField label="Bio" value={provider.bio} />
            <ProviderDetailField
              label="Created"
              value={formatDate(provider.createdAt)}
            />
            <ProviderDetailField
              label="Last updated"
              value={formatDate(provider.updatedAt)}
            />
          </dl>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <ProviderDocument label="Selfie" path={provider.selfie} />
            <ProviderDocument
              label="CNIC front side"
              path={provider.CNICFrontSide}
            />
            <ProviderDocument
              label="CNIC back side"
              path={provider.CNICBackSide}
            />
          </div>
        </>
      )}
    </section>
  );
}

export default ProviderDetails;
