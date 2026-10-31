import { useTranslation } from "react-i18next";
import images from "../assets/images";
import { getPlanAssets } from "../pages/plans/plan/planAssets";
import type { PlanType, WorkshopType } from "../types/general";

// The program/workshop catalog comes from the content (plans.json,
// workshop.json); offerings in the DB refer to it by key (e.g. "mamageniusLogo")
export type CatalogItem = {
  key: string;
  title: string;
  subtitle?: string;
  logo?: string;
};

export const usePrograms = (): CatalogItem[] => {
  const { t, i18n } = useTranslation("plans");
  const plans = t("plans", { returnObjects: true });
  if (!Array.isArray(plans)) return [];

  return (plans as PlanType[]).map((plan) => ({
    key: plan.programLogo,
    title: plan.programHeader,
    subtitle: plan.progrmHeaderDes1,
    logo: getPlanAssets(i18n.language, plan.programImage, plan.programLogo)
      .logo,
  }));
};

export const useWorkshops = (): CatalogItem[] => {
  const { t } = useTranslation("workshop");
  const workshops = t("workshops", { returnObjects: true });
  if (!Array.isArray(workshops)) return [];

  const logos: Record<string, string> = images.workshop.logos;
  return (workshops as WorkshopType[]).map((workshop) => ({
    key: workshop.logo,
    title: workshop.title,
    logo: logos[workshop.logo],
  }));
};

// Both catalogs, for looking up any offering by key
export const useCatalog = () => {
  const programs = usePrograms();
  const workshops = useWorkshops();
  return {
    programs,
    workshops,
    find: (key: string | null | undefined) =>
      [...programs, ...workshops].find((item) => item.key === key),
  };
};
