// ...existing code...
import { useQuery } from "@tanstack/react-query";
import type { PlanType, PlansPage } from "../types/general";
import { useTranslation } from "react-i18next";

export const usePlansPageQuery = () => {
  const { t } = useTranslation("plans");

  return useQuery({
    queryKey: ["plans-page"],
    queryFn: async () => {
      // small delay to ensure i18n loaded (optional)
      await new Promise((resolve) => setTimeout(resolve, 50));

      const header = t("header");
      const body = t("body");
      const plans = (t("plans", { returnObjects: true }) as PlanType[]) || [];

      return { header, body, plans } as PlansPage;
    },
  });
};
// ...existing code...
