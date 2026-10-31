import type { LocalizedText } from "../api/sites";
import { useLanguage } from "../i18n/useLanguage";
import { useSite } from "./useSite";

// Picks the current language from a DB text ({ ro: "…", en: "…" }),
// falling back to the site's default language, then English, then anything
export const useLocalize = () => {
  const language = useLanguage();
  const { defaultLanguage } = useSite();

  return (text: LocalizedText | null | undefined): string => {
    if (!text) return "";
    return (
      text[language] ??
      text[defaultLanguage] ??
      text.en ??
      Object.values(text)[0] ??
      ""
    );
  };
};
