import { useMutation, useQueryClient } from "@tanstack/react-query";
import { adminKeys } from "./AdminKeys";
import {
  deleteAdminContent,
  saveAdminContent,
  uploadContentBanner,
} from "./ContentServices";

export const useSaveAdminContent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: saveAdminContent,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: adminKeys.content() });
      await queryClient.invalidateQueries({
        queryKey: ["customer", "homepage-content"],
      });
    },
  });
};

export const useDeleteAdminContent = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteAdminContent,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: adminKeys.content() });
      await queryClient.invalidateQueries({
        queryKey: ["customer", "homepage-content"],
      });
    },
  });
};

export const useUploadContentBanner = () =>
  useMutation({ mutationFn: uploadContentBanner });
