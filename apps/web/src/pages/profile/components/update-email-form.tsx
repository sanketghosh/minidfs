// Components
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { Button } from "@/components/ui/button";

// Packages
import { IconLoader } from "@tabler/icons-react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// Local Modules
import { ChangeEmailSchema, type ChangeEmailValues } from "@minidfs/schemas";
import { useChangeEmailAction } from "@/pages/profile/actions/use-change-email-action";

export function UpdateEmailForm() {
  const changeEmail = useChangeEmailAction();

  const form = useForm<ChangeEmailValues>({
    resolver: zodResolver(ChangeEmailSchema),
    defaultValues: {
      newEmail: "",
    },
  });

  async function updateEmailHandler(data: ChangeEmailValues) {
    try {
      const result = await changeEmail.mutateAsync(data);
      toast.add({
        title: "SUCCESS!",
        description: result.message,
      });
    } catch (error) {
      toast.add({
        title: "FAILED",
        description:
          error instanceof Error ? error.message : "Failed to change email.",
      });
    }
  }

  return (
    <div>
      <form
        onSubmit={form.handleSubmit(updateEmailHandler)}
        id="update-email"
        className="space-y-2"
      >
        <FieldGroup>
          <Controller
            name="newEmail"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="update-email-name">Email</FieldLabel>
                <Input
                  {...field}
                  id="update-email-name"
                  aria-invalid={fieldState.invalid}
                  type="email"
                  autoComplete="off"
                  placeholder="jas@mail.com"
                  disabled={changeEmail.isPending}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <Button
          type="submit"
          disabled={changeEmail.isPending}
          className={"w-full"}
        >
          {changeEmail.isPending ? (
            <>
              <IconLoader className="mr-2 h-3.5 w-3.5 animate-spin" />
              Updating Email
            </>
          ) : (
            <>Update Email</>
          )}
        </Button>
      </form>
    </div>
  );
}
