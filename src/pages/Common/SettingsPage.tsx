import { useEffect, useState } from "react";
import { Monitor } from "lucide-react";
import CommonPageHeader from "@/components/Pages/COMMONPAGES/Shared/CommonPageHeader";
import SettingthemeAppearance from "../../components/Pages/COMMONPAGES/Setting/SettingthemeAppearance";
import SettingNotificationAppearance from "../../components/Pages/COMMONPAGES/Setting/SettingNotificationAppearance";
import SettingLanguagePrefrences from "../../components/Pages/COMMONPAGES/Setting/SettingLanguagePrefrences";
import { useCurrentUser } from "@/context/UserContext";
import { useUpdateCurrentUserPreference } from "@/data/userMutations";
import {
  getNotificationPreferences,
  notifyNotificationPreferencesChanged,
  type NotificationPreferences,
} from "@/lib/notificationPreferences";

type Theme = "Light" | "Dark" | "System";
const getStoredTheme = (): Theme => {
  const theme = localStorage.getItem("theme");
  return theme === "Light" || theme === "Dark" || theme === "System"
    ? theme
    : "Light";
};

export default function SettingsPage() {
  const { currentUser } = useCurrentUser();
  const updatePreferenceMutation = useUpdateCurrentUserPreference();
  const userId = currentUser?.id;
  const [theme, setTheme] = useState<Theme>(getStoredTheme);
  const [preferences, setPreferences] = useState<NotificationPreferences>(() =>
    getNotificationPreferences(userId),
  );
  const [language, setLanguage] = useState(currentUser?.language || "English");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!userId) return;
    setPreferences(getNotificationPreferences(userId));
    if (currentUser?.language) setLanguage(currentUser.language);
    if (
      currentUser?.theme === "Light" ||
      currentUser?.theme === "Dark" ||
      currentUser?.theme === "System"
    ) {
      setTheme(currentUser.theme);
      localStorage.setItem("theme", currentUser.theme);
      window.dispatchEvent(new Event("nearfix:themechange"));
    }
  }, [currentUser?.language, currentUser?.theme, userId]);

  const selectTheme = (nextTheme: Theme) => {
    setTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
    window.dispatchEvent(new Event("nearfix:themechange"));
    if (userId)
      void updatePreferenceMutation.mutate({ userId, theme: nextTheme });
  };

  const updatePreference = (key: keyof NotificationPreferences) => {
    setPreferences((current) => ({
      ...current,
      [key]: !current[key],
    }));
    setSaved(false);
  };

  const savePreferences = () => {
    localStorage.setItem(`nearfix:notification-preferences:${userId ?? "guest"}`, JSON.stringify(preferences));
    notifyNotificationPreferencesChanged();
    setSaved(true);
  };

  const selectLanguage = (nextLanguage: string) => {
    setLanguage(nextLanguage);
    if (userId)
      void updatePreferenceMutation.mutate({ userId, language: nextLanguage });
  };

  return (
    <section className="mx-auto max-w-[1000px] space-y-7 px-1 py-2 text-[var(--text)] md:px-2">
      <CommonPageHeader
        eyebrow="Personalize your account"
        icon={<Monitor size={16} />}
        title="Settings"
        description="Choose how NearFix looks and which updates you want to receive."
      />

      <SettingthemeAppearance theme={theme} setTheme={selectTheme} />

      <SettingNotificationAppearance
        updatePreference={updatePreference}
        savePreferences={savePreferences}
        preferences={preferences}
        saved={saved}
      />

      <SettingLanguagePrefrences
        language={language}
        setLanguage={selectLanguage}
      />
    </section>
  );
}
