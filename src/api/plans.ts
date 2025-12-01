// ...existing code...
import { useQuery } from "@tanstack/react-query";
import type { Languages } from "../types/general";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";

type Plan = {
  programHeader: string;
  progrmHeaderDes1: string;
  progrmHeaderDes2: string;
  programImage: string;
  programLogo: string;
  colorPDes: string;
  programDes: string;
};
type PlansPage = {
  plans: Plan[];
  header: string;
  body: string;
};

export const usePlansPageQuery = ({ lang }: { lang: Languages }) => {
  const { t, i18n } = useTranslation("plans");
  useEffect(() => {
    if (i18n.language !== lang) {
      void i18n.changeLanguage(lang);
    }
  }, [i18n, lang]);

  return useQuery({
    queryKey: ["Plans-page", lang],
    queryFn: async () => {
      // small delay to ensure i18n loaded (optional)
      await new Promise((resolve) => setTimeout(resolve, 50));

      const header = t("header");
      const body = t("body");
      const plans = (t("plans", { returnObjects: true }) as Plan[]) || [];

      return { header, body, plans } as PlansPage;
    },
  });
};
// ...existing code...
