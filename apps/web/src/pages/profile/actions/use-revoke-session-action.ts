// Components
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Local modules
import { authClient } from "@/lib/auth-client";
import {
  RevokeSessionSchema,
  type RevokeSessionValues,
} from "@minidfs/schemas";

export function useRevokeSessionAction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: RevokeSessionValues) => {
      const result = RevokeSessionSchema.safeParse(data);

      if (!result.success) {
        throw new Error("Invalid session token.");
      }

      const { error } = await authClient.revokeSession({
        token: result.data.token,
      });

      if (error) {
        throw new Error(error.message);
      }

      return {
        success: true,
        message: "Session revoked successfully.",
      };
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["sessions"],
      });
    },
  });
}
