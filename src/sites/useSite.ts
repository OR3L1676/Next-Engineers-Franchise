import { useContext } from "react";
import { useSearchParams } from "react-router";
import { useLanguage } from "../i18n/useLanguage";
import { GLOBAL_SOCIAL_LINKS, toSocialItems } from "../constants/socials";
import { saveLanguage } from "./language";
import { SiteContext } from "./site-context";

// The site (global / country / franchise) the current page belongs to
export const useSite = () => {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite must be used inside a site route");
  return site;
};

// Turns a page path into a URL inside the current site:
// sitePath("progress") → "/ro/brasov/progress", sitePath() → "/ro/brasov"
export const useSitePath = () => {
  const { basePath } = useSite();
  return (path = "") => {
    const page = path.replace(/^\/+/, "");
    if (!page) return basePath || "/";
    return `${basePath}/${page}`;
  };
};

// {{city}}, {{email}}… values for the current language
export const useSiteVariables = () => {
  const site = useSite();
  const language = useLanguage();
  return site.variables[language] ?? site.variables[site.defaultLanguage];
};

// Franchise links → country links → Next Engineers' global pages
export const useSiteSocials = () => {
  const { franchise, country } = useSite();
  const hasLinks = (links?: object) => !!links && Object.keys(links).length > 0;
  const links =
    [franchise?.socials, country?.socials].find(hasLinks) ?? GLOBAL_SOCIAL_LINKS;
  return toSocialItems(links);
};

// The site's languages for the switcher. Choosing one saves it and puts it in the
// URL (?lang=…); the site route loader then applies it.
export const useSiteLanguage = () => {
  const { languages } = useSite();
  const language = useLanguage();
  const [, setSearchParams] = useSearchParams();

  const setLanguage = (lng: string) => {
    saveLanguage(lng);
    setSearchParams(
      (current) => {
        const next = new URLSearchParams(current);
        next.set("lang", lng);
        return next;
      },
      { replace: true, preventScrollReset: true },
    );
  };

  return { language, languages, setLanguage };
};
