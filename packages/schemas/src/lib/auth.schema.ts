import z from "zod";

export const SignUpSchema = z
  .object({
    name: z
      .string()
      .min(1, {
        message: "Username of at least four characters needed.",
      })
      .max(12, {
        message: "Maximum twelve characters acceptable.",
      }),
    email: z.email({
      message: "A valid email is required",
    }),
    password: z.string().min(9, {
      message: "At least nine characters needed.",
    }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password did not match",
    path: ["confirmPassword"],
  });

export const SignInSchema = z.object({
  email: z.email({
    message: "Not a valid email address.",
  }),
  password: z.string().min(6, {
    message: "Must be of at least six characters.",
  }),
});

export type SignInFieldValues = z.infer<typeof SignInSchema>;
export type SignUpFieldValues = z.infer<typeof SignUpSchema>;
