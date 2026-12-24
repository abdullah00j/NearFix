import { useEffect, useRef, useState } from "react";
import { Camera, ChevronDown, ImagePlus, UserRound } from "lucide-react";
import {
  useCurrentUserProfileQuery,
  useUserProfileImageUrl,
} from "@/data/userQueries";
import {
  useUpdateCurrentUserPreference,
  useUpdateCurrentUserForm,
  useUploadCurrentUserProfileImage,
} from "@/data/userMutations";
import ProfileSkeleton from "./Skeleton/ProfileSkeleton";
import CommonPageHeader from "@/components/Pages/COMMONPAGES/Shared/CommonPageHeader";
import ProviderDetails from "@/components/Pages/COMMONPAGES/Profile/ProviderDetails";
import WorkspaceControls from "@/components/Pages/COMMONPAGES/Profile/WorkspaceControls";
import { useProvider } from "@/context/ProviderContext";

type Theme = "Light" | "Dark" | "System";

const Profile = () => {
  const userQuery = useCurrentUserProfileQuery();
  const user = userQuery.data ?? null;
  const loading = userQuery.isLoading;
  const photoInputRef = useRef<HTMLInputElement>(null);
  const uploadPhoto = useUploadCurrentUserProfileImage();
  const updatePreference = useUpdateCurrentUserPreference();
  const [name, setName] = useState<string | null>(null);
  const updateForm = useUpdateCurrentUserForm();

  const { currentProvider, loading: providerLoading } = useProvider();

  const userProfile = {
    name: user?.name ?? "",
    profileImage: user?.profileImage ?? "",
    email: user?.email ?? "",
  };

  const profileImageQuery = useUserProfileImageUrl(
    userProfile.profileImage.trim(),
  );

  const profileImageSrc = profileImageQuery.data ?? "/user-icon.webp";

  const [language, setLanguage] = useState<string | null>(null);
  const [theme, setTheme] = useState<Theme | null>(null);
  const effectiveTheme: Theme =
    theme ??
    (user?.theme === "Light" ||
    user?.theme === "Dark" ||
    user?.theme === "System"
      ? user.theme
      : (() => {
          const savedTheme = localStorage.getItem("theme");

          if (
            savedTheme === "Light" ||
            savedTheme === "Dark" ||
            savedTheme === "System"
          ) {
            return savedTheme;
          }

          return "Light";
        })());

  useEffect(() => {
    localStorage.setItem("theme", effectiveTheme);
    window.dispatchEvent(new Event("nearfix:themechange"));
  }, [effectiveTheme]);

  const handleChangePhoto = () => {
    photoInputRef.current?.click();
  };

  const handlePhotoSelected = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;

    try {
      await uploadPhoto.mutateAsync(file);
    } catch {
      // MutationCache reports upload failures through a toast.
    }
  };

  const handleNameBlur = () => {
    const trimmedName = (name ?? user?.name ?? "").trim();
    if (!trimmedName || !user) return;
    if (trimmedName === user.name) return;
    updateForm.mutate({ userId: user.id, name: trimmedName });
  };

  const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  if (loading) return <ProfileSkeleton />;
  if (userQuery.isError)
    return (
      <div className="rounded-xl border border-line p-6">
        <p role="alert">{userQuery.error.message}</p>
        <button
          className="mt-3 underline"
          onClick={() => void userQuery.refetch()}
        >
          Retry
        </button>
      </div>
    );

  return (
    <main
      className={`
       
        px-6
        py-8
        
        duration-300
        text-slate-900 dark:text-slate-100
      `}
    >
      <div className="mx-auto max-w-[1280px] ">
        <section>
          <CommonPageHeader
            eyebrow="Your account"
            icon={<UserRound size={16} />}
            title="Profile"
            description="Manage your personal details, preferences, and account settings."
          />

          {/* ================= AVATAR ================= */}

          <div className="mt-8">
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoSelected}
              aria-label="Choose a profile photo"
            />
            <p
              className={`
                mb-3
                text-sm
                font-medium
                text-slate-800 dark:text-slate-200
              `}
            >
              Avatar
            </p>

            <div className="group relative h-16 w-16">
              <button
                type="button"
                onClick={handleChangePhoto}
                disabled={uploadPhoto.isPending}
                aria-label="Change profile picture"
                className="
                  relative
                  h-16
                  w-16
                  overflow-hidden
                  rounded-full
                  outline-none
                  ring-offset-2
                  
                  focus-visible:ring-2
                  focus-visible:ring-slate-500
                "
              >
                {/* Avatar */}

                <div
                  className="
                    flex
                    h-full
                    w-full
                    items-center
                    justify-center
                    bg-green-800
                    text-3xl
                    font-normal
                    text-white
                  "
                >
                  <img
                    src={profileImageSrc}
                    alt="Profile"
                    className="h-full w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.onerror = null;
                      event.currentTarget.src = "/user-icon.webp";
                    }}
                  />
                </div>

                {/* Hover Overlay */}

                <div
                  className="
                    absolute
                    inset-0
                    flex
                    items-center
                    justify-center
                    bg-black/55
                    opacity-0
                    transition-opacity
                    duration-200
                    group-hover:opacity-100
                  "
                >
                  <Camera size={22} className="text-white" />
                </div>
              </button>
            </div>
            {/* Change Photo */}

            <button
              type="button"
              onClick={handleChangePhoto}
              disabled={uploadPhoto.isPending}
              className={`
                mt-3
                inline-flex
                items-center
                gap-2
                rounded-lg
                border
                px-3
                py-2
                text-sm
                font-medium
                
                border-slate-300 dark:border-[#3a3a3a]
                text-slate-800 dark:text-slate-200
                hover:bg-slate-50 dark:hover:bg-[#222222]
              `}
            >
              {uploadPhoto.isPending ? (
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-r-transparent" />
              ) : (
                <ImagePlus size={16} />
              )}
              {uploadPhoto.isPending ? "Uploading photo..." : "Change photo"}
            </button>
          </div>

          {/* ================= NAME ================= */}

          <div>
            <div className="mt-5 w-full max-w-[320px]">
              <label
                htmlFor="name"
                className={`
                mb-2
                block
                text-sm
                font-medium
                text-slate-800 dark:text-slate-200
              `}
              >
                Name
              </label>

              <input
                id="name"
                type="text"
                value={name ?? userProfile.name}
                onChange={handleInput}
                onBlur={handleNameBlur}
                name="name"
                placeholder="Enter your name"
                autoComplete="name"
                className={`
                h-10
                w-full
                rounded-lg
                border
                px-3
                text-sm
                outline-none
                
                bg-white dark:bg-[#1b1b1b]
                border-slate-300 dark:border-[#3a3a3a]
                text-slate-900 dark:text-white
                focus:border-slate-500 focus:ring-[#115e59] dark:focus:ring-[#14b8a6]
                focus:ring-2
              `}
              />
              {updateForm.isPending && (
                <p role="status" className="mt-2 text-sm text-slate-500">
                  Saving name...
                </p>
              )}
            </div>

            {/* ================= EMAIL ================= */}

            <div className="mt-5 w-full max-w-[320px]">
              <p
                className={`
                mb-2
                text-sm
                font-medium
                text-slate-800 dark:text-slate-200
              `}
              >
                Email
              </p>

              <p className={`text-sm text-slate-500 dark:text-slate-400`}>
                {userProfile.email}
              </p>
            </div>
          </div>
        </section>

        {user?.activeRole === "PROVIDER" && (
          <ProviderDetails
            provider={currentProvider}
            loading={providerLoading}
          />
        )}

        {/* =================================================
            SYSTEM PREFERENCES
        ================================================= */}

        <section
          className={`
            mt-10
            border-t
            pt-10
            border-slate-200 dark:border-[#303030]
          `}
        >
          <h2
            className={`
              text-lg
              font-medium
              text-slate-900 dark:text-slate-100
            `}
          >
            System preferences
          </h2>

          <div
            className="
              mt-5
              flex
              flex-col
              gap-5
              sm:flex-row
            "
          >
            {/* ================= LANGUAGE ================= */}

            <div className="w-full max-w-[302px]">
              <label
                htmlFor="language"
                className={`
                  mb-2
                  block
                  text-sm
                  font-medium
                  text-slate-800 dark:text-slate-200
                `}
              >
                Language
              </label>

              <div className="relative">
                <select
                  id="language"
                  value={language ?? user?.language ?? "English"}
                  onChange={(event) => {
                    const nextLanguage = event.target.value;
                    setLanguage(nextLanguage);
                    if (user && nextLanguage !== user.language) {
                      updatePreference.mutate({
                        userId: user.id,
                        language: nextLanguage,
                      });
                    }
                  }}
                  className={`
                    h-10
                    w-full
                    appearance-none
                    rounded-lg
                    border
                    px-4
                    pr-10
                    text-sm
                    outline-none
                    
                    bg-white dark:bg-[#1b1b1b]
                    border-slate-300 dark:border-[#3a3a3a]
                    text-slate-900 dark:text-white
                    focus:ring-2
                    focus:border-slate-500 focus:ring-[#115e59] dark:focus:ring-[#14b8a6]
                  `}
                >
                  <option value="English">English</option>

                  <option value="Urdu">Urdu</option>
                </select>

                <ChevronDown
                  size={17}
                  className={`
                    pointer-events-none
                    absolute
                    right-3
                    top-1/2
                    -translate-y-1/2
                    text-slate-800 dark:text-slate-200
                  `}
                />
              </div>
            </div>

            {/* ================= THEME ================= */}

            <div className="w-full max-w-[302px]">
              <label
                htmlFor="theme"
                className={`
                  mb-2
                  block
                  text-sm
                  font-medium
                  text-slate-800 dark:text-slate-200
                `}
              >
                Theme
              </label>

              <div className="relative">
                <select
                  id="theme"
                  value={effectiveTheme}
                  onChange={(event) => {
                    const nextTheme = event.target.value as Theme;
                    setTheme(nextTheme);
                    if (user && nextTheme !== user.theme) {
                      updatePreference.mutate({
                        userId: user.id,
                        theme: nextTheme,
                      });
                    }
                  }}
                  className={`
                    h-10
                    w-full
                    appearance-none
                    rounded-lg
                    border
                    px-4
                    pr-10
                    text-sm
                    outline-none
                    
                    bg-white dark:bg-[#1b1b1b]
                    border-slate-300 dark:border-[#3a3a3a]
                    text-slate-900 dark:text-white
                    focus:ring-2
                    focus:border-slate-500 focus:ring-[#115e59] dark:focus:ring-[#14b8a6]
                  `}
                >
                  <option value="Light">Light</option>

                  <option value="Dark">Dark</option>

                  <option value="System">System</option>
                </select>

                <ChevronDown
                  size={17}
                  className={`
                    pointer-events-none
                    absolute
                    right-3
                    top-1/2
                    -translate-y-1/2
                    text-slate-800 dark:text-slate-200
                  `}
                />
              </div>
            </div>
          </div>
        </section>

        <WorkspaceControls />
      </div>
    </main>
  );
};

export default Profile;
