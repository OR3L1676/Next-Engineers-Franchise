import type { Site } from "./site";

const STORAGE_KEY = "lang";

export const LANGUAGE_LABELS: Record<string, string> = {
  en: "English",
  ro: "Română",
  he: "עברית",
};

const readSavedLanguage = () => {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

export const saveLanguage = (lng: string) => {
  try {
    localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    // Storage can be blocked (private mode); the ?lang URL param still works
  }
};

// ?lang=… → saved choice → site default, each only if this site offers it
export const pickLanguage = (
  url: URL,
  site?: Pick<Site, "languages" | "defaultLanguage">,
) => {
  const candidates = [url.searchParams.get("lang"), readSavedLanguage()];
  if (!site) return candidates.find(Boolean) ?? "en";
  return (
    candidates.find((lng) => lng && site.languages.includes(lng)) ??
    site.defaultLanguage
  );
};
