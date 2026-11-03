import { z } from "zod";

export const ChangeEmailSchema = z.object({
  newEmail: z
    .string()
    .email({ message: "Please enter a valid email address." }),
});

export const DeleteAccountSchema = z
  .object({
    confirmText: z
      .string()
      .min(1, { message: 'Please type "DELETE" to confirm.' }),
    password: z.string().optional(),
  })
  .refine((data) => data.confirmText === "DELETE", {
    message: 'Please type "DELETE" to confirm account deletion.',
    path: ["confirmText"],
  });

export type DeleteAccountValues = z.infer<typeof DeleteAccountSchema>;
export type ChangeEmailValues = z.infer<typeof ChangeEmailSchema>;
