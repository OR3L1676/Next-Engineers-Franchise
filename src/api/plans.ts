import { useQuery } from "@tanstack/react-query";
import type { Languages } from "../types/general";
import { useTranslation } from "react-i18next";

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
  i18n.changeLanguage(lang);
  return useQuery({
    queryKey: ["Plans-page"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
      return t("PlansPage", { returnObjects: true }) as PlansPage;
    },
  });
};
