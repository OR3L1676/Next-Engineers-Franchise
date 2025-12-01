import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createItem } from "./api";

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
