// Components
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Local modules
import { authClient } from "@/lib/auth-client";
import { PasswordFormSchema, type PasswordFormValues } from "@minidfs/schemas";

export function useChangePasswordAction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: PasswordFormValues) => {
      const result = PasswordFormSchema.safeParse(data);

      if (!result.success) {
        throw new Error(
          result.error.issues[0]?.message || "Invalid password data.",
        );
      }

      const { currentPassword, newPassword, revokeOtherSessions } = result.data;

      const { error } = await authClient.changePassword({
        currentPassword,
        newPassword,
        revokeOtherSessions: !!revokeOtherSessions,
      });

      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        message: "Password changed successfully.",
      };
    },

    onSuccess: async (_data, variables) => {
      if (variables.revokeOtherSessions) {
        await queryClient.invalidateQueries({
          queryKey: ["session"],
        });
      }
    },
  });
}
