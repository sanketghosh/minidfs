// Components
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Local Modules
import { authClient } from "@/lib/auth-client";
import { ChangeEmailSchema, type ChangeEmailValues } from "@minidfs/schemas";

export function useChangeEmailAction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ChangeEmailValues) => {
      const result = ChangeEmailSchema.safeParse(data);

      if (!result.success) {
        throw new Error("Invalid email address.");
      }

      const { error } = await authClient.changeEmail({
        newEmail: result.data.newEmail,
      });

      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        message: "Email change requested successfully.",
      };
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["session"],
      });
    },
  });
}
