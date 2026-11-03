// Local Modules
import { authClient } from "@/lib/auth-client";
import { SignUpSchema, type SignUpFieldValues } from "@minidfs/schemas";

// action
export const useSignUpAction = async (payload: SignUpFieldValues) => {
  const parsed = SignUpSchema.safeParse(payload);

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Not a valid input.");
  }

  const { email, password, name, confirmPassword } = parsed.data;

  if (password !== confirmPassword) {
    throw new Error("Password doesn't match with confirm password");
  }

  const res = await authClient.signUp.email({
    name: name,
    email: email,
    password: confirmPassword,
    callbackURL: "/dashboard",
  });
  return res;
};
