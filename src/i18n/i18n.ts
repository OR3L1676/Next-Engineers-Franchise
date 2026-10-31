import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";
import type { SiteVariables } from "../api/sites";

// Every namespace in public/locales, loaded together so pages never wait for one
const NAMESPACES = [
  "navbar",
  "home",
  "plans",
  "workshop",
  "about-us",
  "contact",
  "sections",
  "franchisee",
  "legal",
];

// {{city}}, {{franchiseName}}… for the current site, per language
let siteVariables: Record<string, SiteVariables> = {};
let siteDefaultLanguage = "en";

const applySiteVariables = (lng: string) => {
  // i18next reads defaultVariables on every t() call, so this takes effect immediately
  i18n.options.interpolation = {
    ...i18n.options.interpolation,
    defaultVariables:
      siteVariables[lng] ?? siteVariables[siteDefaultLanguage] ?? {},
  };
};

i18n.on("languageChanged", applySiteVariables);

let initPromise: Promise<unknown> | undefined;

// Called by the site route loader before anything renders (browser only)
export const setSiteLanguage = async (lng: string) => {
  initPromise ??= i18n
    .use(HttpBackend)
    .use(initReactI18next)
    .init({
      lng,
      fallbackLng: "en",
      ns: NAMESPACES,
      defaultNS: "navbar",
      interpolation: { escapeValue: false },
      backend: { loadPath: "/locales/{{lng}}/{{ns}}.json" },
    });
  await initPromise;

  if (i18n.language !== lng) await i18n.changeLanguage(lng);
  applySiteVariables(lng);
};

export const setSiteVariables = (
  variables: Record<string, SiteVariables>,
  defaultLanguage: string,
) => {
  siteVariables = variables;
  siteDefaultLanguage = defaultLanguage;
  if (i18n.isInitialized) applySiteVariables(i18n.language);
};

export default i18n;
