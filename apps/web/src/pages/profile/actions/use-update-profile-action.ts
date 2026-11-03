// Packages
import { useMutation, useQueryClient } from "@tanstack/react-query";

// Local modules
import { authClient } from "@/lib/auth-client";
import { useSessionStore } from "@/hooks/use-session-store";
import { ProfileFormSchema, type ProfileFormValues } from "@minidfs/schemas";

export function useUpdateProfileAction() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ProfileFormValues) => {
      const result = ProfileFormSchema.safeParse(data);

      if (!result.success) {
        throw new Error("Invalid profile data.");
      }

      const { data: response, error } = await authClient.updateUser({
        name: result.data.name,
        image: result.data.image,
      });

      if (error) {
        throw new Error(error.message);
      }

      return result.data;
    },

    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey: ["session"] });

      const previousUser = useSessionStore.getState().user_data;

      // Optimistically update Zustand
      useSessionStore.setState((state) => ({
        user_data: state.user_data
          ? {
              ...state.user_data,
              name: data.name,
              image: data.image,
            }
          : null,
      }));

      return { previousUser };
    },

    onError: (_error, _variables, context) => {
      if (context?.previousUser) {
        useSessionStore.setState({
          user_data: context.previousUser,
        });
      }
    },

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["session"] });
    },
  });
}
