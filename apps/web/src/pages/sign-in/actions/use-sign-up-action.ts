// Local Modules
import { authClient } from "@/lib/auth-client";
import { SignInSchema, type SignInFieldValues } from "@minidfs/schemas";

export const useSignInAction = async (payload: SignInFieldValues) => {
  const parsed = SignInSchema.safeParse(payload);

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Not a valid input.");
  }

  const { email, password } = parsed.data;

  const res = await authClient.signIn.email({
    email: email,
    password: password,
    rememberMe: true,
    callbackURL: "/dashboard",
  });
  return res;
};
