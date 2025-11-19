import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createItem } from "./api";
import type { Languages } from "../types/general";
import { homePageContentSwitch } from "../pages/home/page-content-switch/page-content-switch";

export const useOurMethodologyQuery = () => {
  return useQuery({
    queryKey: ["our-methodology"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
    },
  });
};

export const useHomePageQuery = ({ lang }: { lang: Languages }) => {
  return useQuery({
    queryKey: ["home-page"],
    queryFn: async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
      return homePageContentSwitch(lang);
    },
  });
};

export const useContactUsMut = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      ...args
    }: {
      firstName: string;
      lastName: string;
      phone: string;
      email: string;
      address: string;
      message: string;
    }) => {
      await createItem("contact-us", {
        args,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contact-us"] });
    },
  });
};
