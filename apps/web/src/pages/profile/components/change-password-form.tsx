// Packages
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconKey, IconLoader } from "@tabler/icons-react";

// Local Modules
import { PasswordFormSchema, type PasswordFormValues } from "@minidfs/schemas";
import { useChangePasswordAction } from "@/pages/profile/actions/use-change-password-action";

// Components
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";

export function ChangePasswordForm() {
  const changePassword = useChangePasswordAction();

  const form = useForm<PasswordFormValues>({
    resolver: zodResolver(PasswordFormSchema) as any,
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
      revokeOtherSessions: true,
    },
  });

  async function changePasswordHandler(data: PasswordFormValues) {
    try {
      const result = await changePassword.mutateAsync(data);

      toast.add({
        title: "SUCCESS!",
        description: result.message,
      });
      form.reset();
    } catch (error) {
      toast.add({
        title: "FAILED!",
        description:
          error instanceof Error ? error.message : "Failed to change password.",
      });
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-sans">
          <IconKey className="text-primary h-5 w-5" /> Change Password
        </CardTitle>
        <CardDescription>
          Ensure your account is using a long, random password to stay secure.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={form.handleSubmit(changePasswordHandler)}
          className="space-y-4"
          id="change-password-form"
        >
          <FieldGroup>
            <Controller
              name="currentPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="change-password-form-current-password">
                    Current Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="change-password-form-current-password"
                    aria-invalid={fieldState.invalid}
                    type="password"
                    autoComplete="off"
                    placeholder="9e6eb19d731a1525f"
                    disabled={changePassword.isPending}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="newPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="change-password-form-new-password">
                    New Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="change-password-form-new-password"
                    aria-invalid={fieldState.invalid}
                    type="password"
                    autoComplete="off"
                    placeholder="a0d71b925460ebd2cc89"
                    disabled={changePassword.isPending}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="change-password-form-confirm-password">
                    Confirm New Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="change-password-form-confirm-password"
                    aria-invalid={fieldState.invalid}
                    type="password"
                    autoComplete="off"
                    placeholder="a0d71b925460ebd2cc89"
                    disabled={changePassword.isPending}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="revokeOtherSessions"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  orientation="horizontal"
                  className="rounded-lg border p-4"
                >
                  <Checkbox
                    id="change-password-form-revoke-other-sessions"
                    name={field.name}
                    ref={field.ref}
                    checked={field.value}
                    onCheckedChange={field.onChange}
                    disabled={changePassword.isPending}
                  />
                  <FieldContent>
                    <FieldLabel htmlFor="change-password-form-revoke-other-sessions">
                      Sign out of other devices.
                    </FieldLabel>
                    <FieldDescription>
                      Revoke all other active sessions when updating password
                      for security.
                    </FieldDescription>
                  </FieldContent>

                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="vertical">
          <Button
            type="submit"
            className={"w-full"}
            form="change-password-form"
            disabled={changePassword.isPending}
          >
            {!changePassword.isPending ? (
              "Update Password"
            ) : (
              <>
                <IconLoader className="mr-2 h-3.5 w-3.5 animate-spin" />
                Updating Password
              </>
            )}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
