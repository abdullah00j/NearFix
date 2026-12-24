import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import BecomeProviderHeader from "../../components/Pages/CUSTOMER/BecomeProvider/BecomeProviderHeader";
import BecomeProviderFooter from "../../components/Pages/CUSTOMER/BecomeProvider/BecomeProviderFooter";
import BasicDetail from "../../components/Pages/CUSTOMER/BecomeProvider/BasicDetail";
import CnicVerfication from "../../components/Pages/CUSTOMER/BecomeProvider/CnicVerfication";
import BecomeProviderReview from "../../components/Pages/CUSTOMER/BecomeProvider/BecomeProviderReview";
import BecomeProviderProgressBar from "../../components/Pages/CUSTOMER/BecomeProvider/BecomeProviderProgressBar";
import { toast } from "react-toastify";
import { useUploadDocument } from "@/hooks/useUploadDocument";
import BecomeProviderPageSkeleton from "./CustomerSkeleton/BecomeProviderPageSkeleton";
import ApplicationSubmitted from "@/components/Pages/CUSTOMER/BecomeProvider/ApplicationSubmitted";
import { useQueryClient } from "@tanstack/react-query";
import { userKeys } from "@/data/userKeys";
import { useNavigate } from "react-router-dom";
import { useCurrentUser } from "@/context/UserContext";
import { useCreateProviderApplication } from "@/data/PROVIDER/ProviderMutation";
import { useProviderApplicationStatusQuery } from "@/data/PROVIDER/ProviderQueries";
import { changeWorkspace, getCurrentAuthSession } from "@/data/userServices";

type ProviderApplication = {
  businessName: string;
  serviceArea: string;
  legalBusinessName: string;
  cinNumber: string;
  selfie: string;
  cninDocumentFrontSide: string;
  cnicDocumentBackSide: string;
};

const applicationStorageKey = "nearfix:provider-application-draft";

const totalSteps = 4;
type UploadTarget = "selfie" | "frontDocument" | "backDocument";

const testUploadsEnabled =
  import.meta.env.VITE_NEARFIX_ENABLE_TEST_UPLOADS === "true";
const loadApplicationDraft = (): Partial<ProviderApplication> => {
  localStorage.removeItem(applicationStorageKey);
  return {};
};

export default function BecomeProviderPage() {
  const [applicationDraft] = useState(loadApplicationDraft);
  const [step, setStep] = useState(1);
  const [businessName, setBusinessName] = useState(
    () => applicationDraft.businessName ?? "",
  );
  const [selfie, setSelfie] = useState<File | null>(null);
  const [selfieUploadPath, setSelfieUploadPath] = useState<string | null>(
    () => applicationDraft.selfie || null,
  );
  const [serviceArea, setServiceArea] = useState(
    () => applicationDraft.serviceArea ?? "",
  );
  const [cinNumber, setCinNumber] = useState(
    () => applicationDraft.cinNumber ?? "",
  );
  const [legalBusinessName, setLegalBusinessName] = useState(
    () => applicationDraft.legalBusinessName ?? "",
  );
  const [cninDocumentFrontSide, setcninDocumentFrontSide] = useState<
    string | null
  >(() => applicationDraft.cninDocumentFrontSide || null);
  const [cnicDocumentBackSide, setCnicDocumentBackSide] = useState<
    string | null
  >(() => applicationDraft.cnicDocumentBackSide || null);
  const [frontDocumentFile, setFrontDocumentFile] = useState<File | null>(null);
  const [backDocumentFile, setBackDocumentFile] = useState<File | null>(null);
  const [uploadTarget, setUploadTarget] = useState<UploadTarget | null>(null);
  const [documentError, setDocumentError] = useState("");
  const [saved, setSaved] = useState(false);
  const [submittedLocally, setSubmittedLocally] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const createProviderApplication = useCreateProviderApplication();
  const loading = createProviderApplication.isPending;
  const { uploadDocument, loading: imageLoading } = useUploadDocument();

  const { currentUser } = useCurrentUser();
  const applicationStatusQuery = useProviderApplicationStatusQuery(
    currentUser?.id,
  );
  const applicationStatus =
    applicationStatusQuery.data || (submittedLocally ? "PENDING" : "");
  const applicationStatusloading =
    !currentUser?.id || applicationStatusQuery.isLoading;

  const openProviderDashboard = async () => {
    try {
      const session = await getCurrentAuthSession(true);
      if (!session.groups.includes("PROVIDER")) {
        throw new Error(
          "Provider access isn't active yet. Please sign in again.",
        );
      }
      if (!currentUser?.id) throw new Error("User profile not found.");
      const profile = await changeWorkspace(currentUser.id, "PROVIDER");
      queryClient.setQueryData(userKeys.currentProfile(), profile);
      navigate("/provider");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Could not refresh your provider account session.";
      toast.error(message);
    }
  };

  if (applicationStatusloading) {
    return <BecomeProviderPageSkeleton />;
  }

  if (applicationStatusQuery.isError)
    return (
      <div className="rounded-xl border border-line p-5">
        <p role="alert">Unable to load your provider application.</p>
        <button
          className="mt-3 underline"
          onClick={() => void applicationStatusQuery.refetch()}
        >
          Retry
        </button>
      </div>
    );
  if (
    !testUploadsEnabled &&
    applicationStatus !== "PENDING" &&
    applicationStatus !== "APPROVED"
  )
    return (
      <section className="space-y-4 rounded-2xl border border-line bg-[var(--panel)] p-6">
        <BecomeProviderHeader />
        <p>
          Identity verification is currently restricted to the designated
          synthetic development environment. Do not upload real CNIC images
          until access policies have been verified.
        </p>
        <button
          className="underline"
          onClick={() => void applicationStatusQuery.refetch()}
        >
          Refresh application status
        </button>
      </section>
    );
  // if (loading || imageLoading) {
  //   return <BecomeProviderPageSkeleton />;
  // }

  const handleFileUpload = async (
    target: UploadTarget,
    event: ChangeEvent<HTMLInputElement>,
    onUploaded: (file: File, uploadPath: string) => void,
    onInvalid: () => void,
    options: {
      acceptedTypes?: string[];
      invalidTypeMessage?: string;
      tooLargeMessage?: string;
    } = {},
  ) => {
    const file = event.currentTarget.files?.[0] ?? null;
    event.currentTarget.value = "";
    if (!file) return;
    if (!testUploadsEnabled) {
      setDocumentError("Synthetic identity uploads are disabled.");
      return;
    }

    const acceptedTypes = options.acceptedTypes ?? [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];
    if (!acceptedTypes.includes(file.type)) {
      onInvalid();
      setDocumentError(
        options.invalidTypeMessage ?? "Upload a PDF, JPG, or PNG document.",
      );
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      onInvalid();
      setDocumentError(
        options.tooLargeMessage ??
          "The verification document must be 10 MB or smaller.",
      );
      return;
    }

    setDocumentError("");
    setUploadTarget(target);
    try {
      const imageResponse = await uploadDocument(
        file,
        file.type.replace("/", "-"),
      );
      if (!imageResponse) {
        return;
      }
      onUploaded(file, imageResponse);
      setSaved(false);
    } finally {
      setUploadTarget(null);
    }
  };

  const handleDocumentFrontSide = (event: ChangeEvent<HTMLInputElement>) =>
    handleFileUpload(
      "frontDocument",
      event,
      (file, uploadPath) => {
        setFrontDocumentFile(file);
        setcninDocumentFrontSide(uploadPath);
      },
      () => {
        setFrontDocumentFile(null);
        setcninDocumentFrontSide(null);
      },
    );

  const handleDocumentBackSide = (event: ChangeEvent<HTMLInputElement>) =>
    handleFileUpload(
      "backDocument",
      event,
      (file, uploadPath) => {
        setBackDocumentFile(file);
        setCnicDocumentBackSide(uploadPath);
      },
      () => {
        setBackDocumentFile(null);
        setCnicDocumentBackSide(null);
      },
    );

  const handleSelfie = (event: ChangeEvent<HTMLInputElement>) =>
    handleFileUpload(
      "selfie",
      event,
      (file, uploadPath) => {
        setSelfie(file);
        setSelfieUploadPath(uploadPath);
      },
      () => {
        setSelfie(null);
        setSelfieUploadPath(null);
      },
      {
        acceptedTypes: ["image/jpeg", "image/png"],
        invalidTypeMessage: "Upload a JPG or PNG selfie.",
        tooLargeMessage: "The selfie must be 10 MB or smaller.",
      },
    );

  const saveApplication = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading || !testUploadsEnabled) return;
    if (
      !cninDocumentFrontSide ||
      !cnicDocumentBackSide ||
      !selfieUploadPath ||
      !/^\d{13}$/.test(cinNumber.replace(/[-\s]/g, ""))
    ) {
      setDocumentError(
        "Enter a 13-digit synthetic identity number and upload all three synthetic verification images.",
      );
      return;
    }

    const application: ProviderApplication = {
      businessName: businessName.trim(),
      serviceArea: serviceArea.trim(),
      legalBusinessName: legalBusinessName.trim(),
      cinNumber: cinNumber.trim(),
      selfie: selfieUploadPath ?? "",
      cninDocumentFrontSide,
      cnicDocumentBackSide: cnicDocumentBackSide ?? "",
    };

    try {
      const createdApplication = await createProviderApplication.mutateAsync({
        businessName: application.businessName,
        serviceArea: application.serviceArea,
        CNICNumber: application.cinNumber,
        CNICNAME: application.legalBusinessName,
        selfie: application.selfie,
        CNICFrontSide: application.cninDocumentFrontSide,
        CNICBackSide: application.cnicDocumentBackSide,
      });
      if (!createdApplication) {
        throw new Error("The provider application was not saved.");
      }

      localStorage.removeItem(applicationStorageKey);
      setSaved(true);
      setSubmittedLocally(true);
      setStep(totalSteps);
    } catch {
      // MutationCache reports submission failures through a toast.
    }
  };

  const goNext = () => {
    if (step === 1 || step === 2 || step === 3) {
      if (step === 3 && !cninDocumentFrontSide) {
        setDocumentError("Upload a CIN verification document to continue.");
        return;
      }
      if (!formRef.current?.reportValidity()) {
        return;
      }
      setStep((current) => Math.min(current + 1, totalSteps - 1));
      return;
    }
    if (step === 4) formRef.current?.requestSubmit();
  };

  const goBack = () => {
    setStep((current) => Math.max(current - 1, 1));
  };

  return (
    <section className="mx-auto  space-y-6 px-1 py-2 text-[var(--text)] md:px-2">
      {testUploadsEnabled && (
        <p className="rounded-xl border border-amber-500/40 p-3 text-sm">
          Development rehearsal only: use synthetic identity details and images.
        </p>
      )}
      {applicationStatus !== "PENDING" && applicationStatus !== "APPROVED" && (
        <>
          <BecomeProviderHeader />
          <BecomeProviderProgressBar
            totalSteps={totalSteps}
            step={step}
            setStep={setStep}
          />
        </>
      )}

      {applicationStatus === "APPROVED" || applicationStatus === "PENDING" ? (
        <>
          <ApplicationSubmitted
            status={applicationStatus}
            onBackToDashboard={() =>
              applicationStatus === "APPROVED"
                ? void openProviderDashboard()
                : navigate("/")
            }
          />
        </>
      ) : (
        <form
          ref={formRef}
          onSubmit={(event) => {
            if (step < totalSteps - 1) {
              event.preventDefault();
              goNext();
              return;
            }
            void saveApplication(event);
          }}
          aria-busy={loading || imageLoading}
          className="space-y-5"
        >
          {loading && (
            <p className="text-sm text-[var(--muted)]" role="status">
              Submitting your application...
            </p>
          )}
          {step === 1 && (
            <BasicDetail
              businessName={businessName}
              setBusinessName={(value) => {
                setBusinessName(value);
                setSaved(false);
              }}
              selfie={selfie}
              handleSelfie={handleSelfie}
              selfieUploading={uploadTarget === "selfie"}
              serviceArea={serviceArea}
              setServiceArea={(value) => {
                setServiceArea(value);
                setSaved(false);
              }}
              setSaved={setSaved}
            />
          )}

          {step === 2 && (
            <CnicVerfication
              legalBusinessName={legalBusinessName}
              setLegalBusinessName={(value) => {
                setLegalBusinessName(value);
                setSaved(false);
              }}
              cinNumber={cinNumber}
              setCinNumber={(value) => {
                setCinNumber(value);
                setSaved(false);
              }}
              cninDocumentFrontSide={frontDocumentFile}
              cnicDocumentBackSide={backDocumentFile}
              saved={saved}
              handleDocumentFrontSide={handleDocumentFrontSide}
              handleDocumentBackSide={handleDocumentBackSide}
              documentError={documentError}
              frontDocumentUploading={uploadTarget === "frontDocument"}
              backDocumentUploading={uploadTarget === "backDocument"}
              documentUploadDisabled={imageLoading}
              documentInputRef={documentInputRef}
              setSaved={setSaved}
            />
          )}

          {step === 3 && (
            <BecomeProviderReview
              legalBusinessName={legalBusinessName}
              cinNumber={cinNumber}
              selfie={selfie}
              cninDocumentFrontSide={frontDocumentFile}
              cnicDocumentBackSide={backDocumentFile}
              businessName={businessName}
              serviceArea={serviceArea}
            />
          )}
          {step === 3 && documentError && (
            <p className="text-sm text-primary" role="alert">
              {documentError}
            </p>
          )}
        </form>
      )}

      {applicationStatus !== "PENDING" && applicationStatus !== "APPROVED" && (
        <BecomeProviderFooter
          step={step}
          totalSteps={totalSteps}
          saved={saved}
          loading={loading}
          onPrevious={goBack}
          onNext={goNext}
          onSave={() => formRef.current?.requestSubmit()}
          onReview={() => {
            setStep(totalSteps - 1);
          }}
        />
      )}
    </section>
  );
}
