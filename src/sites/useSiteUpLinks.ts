import { useTranslation } from "react-i18next";
import { useSite } from "./useSite";

export type SiteLink = { label: string; path: string };

// Links from a franchise/country site up to the levels above it
export const useSiteUpLinks = (): SiteLink[] => {
  const { level, country } = useSite();
  const { t } = useTranslation("navbar");

  const links: SiteLink[] = [];
  if (level === "franchise" && country) {
    // "Other cities in {{country}}"
    links.push({ label: t("otherCities"), path: `/${country.code}` });
  }
  if (level !== "global") {
    links.push({ label: t("worldwide"), path: "/" });
  }
  return links;
};
