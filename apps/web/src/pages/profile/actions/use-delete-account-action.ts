// Packages
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Local Modules
import {
  DeleteAccountSchema,
  type DeleteAccountValues,
} from "@minidfs/schemas";
import { authClient } from "@/lib/auth-client";
import { useSessionStore } from "@/hooks/use-session-store";

export function useDeleteAccountAction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: DeleteAccountValues) => {
      const result = DeleteAccountSchema.safeParse(data);

      if (!result.success) {
        throw new Error('Please type "DELETE" to confirm account deletion.');
      }

      const { error } = await authClient.deleteUser({
        password: data.password || undefined,
      });

      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        message: "Your account has been deleted successfully.",
      };
    },

    onSuccess: () => {
      useSessionStore.getState().clearSession();
      queryClient.clear();
    },
  });
}
