import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createItem } from "./api";

type ContactUsFormData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  message: string;
};

export const useContactUsMut = () => {
  const BASE_URL = import.meta.env.VITE_BACKEND_BASE_URL;
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ ...args }: ContactUsFormData) => {
      await createItem(`${BASE_URL}/forms`, {
        ...args,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contact-us"] });
    },
  });
};
