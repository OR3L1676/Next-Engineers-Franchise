import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createItem } from "./api";

type ContactUsFormData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  address: string;
  message: string;
  // The site the form is sent from; decides who receives it (both empty = global)
  country?: string;
  franchise?: string;
};

export const useContactUsMut = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ ...args }: ContactUsFormData) => {
      await createItem(`mail`, {
        ...args,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contact-us"] });
    },
  });
};
