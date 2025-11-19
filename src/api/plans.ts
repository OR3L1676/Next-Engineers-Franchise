import { useQuery } from "@tanstack/react-query";
import type { Languages } from "../types/general";
import { PlansPageContentSwitch } from "../pages/plans/page-content-switch/plans-content-switch";

export const usePlansPageQuery = ({ lang }: { lang: Languages }) => {
  return useQuery({
    queryKey: ["Plans-page"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
      return PlansPageContentSwitch(lang);
    },
  });
};
