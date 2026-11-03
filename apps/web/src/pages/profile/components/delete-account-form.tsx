// Packages
import { useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconAlertTriangle, IconLoader, IconTrash } from "@tabler/icons-react";

// Components
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import SignOutButton from "@/pages/profile/components/sign-out-button";

// Local Modules
import {
  DeleteAccountSchema,
  type DeleteAccountValues,
} from "@minidfs/schemas";
import { useDeleteAccountAction } from "@/pages/profile/actions/use-delete-account-action";

export function DeleteAccountForm() {
  const navigate = useNavigate();
  const deleteAccount = useDeleteAccountAction();

  const form = useForm<DeleteAccountValues>({
    resolver: zodResolver(DeleteAccountSchema),
    defaultValues: {
      confirmText: "",
      password: "",
    },
  });

  const onSubmit = async (values: DeleteAccountValues) => {
    try {
      toast.add({
        title: "Deleting Account...",
        description: "Processing account deletion request.",
      });

      const response = await deleteAccount.mutateAsync(values);

      toast.add({
        title: "Account Deleted",
        description: response.message,
      });

      navigate("/sign-up", { replace: true });
    } catch (error) {
      toast.add({
        title: "Account Deletion Failed",
        description:
          error instanceof Error ? error.message : "Unable to delete account.",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-sans">
          <IconAlertTriangle className="text-primary h-5 w-5" />
          Danger Zone. Delete Account
        </CardTitle>

        <CardDescription>
          Permanently remove your profile, data, and all associated sessions.
          This action cannot be undone.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="w-full space-y-2"
          id="delete-account-form"
        >
          <FieldGroup>
            <Controller
              name="confirmText"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor="delete-account-form-confirm-text">
                    Type &quot;DELETE&quot; to confirm
                  </FieldLabel>
                  <Input
                    {...field}
                    id="delete-account-form-confirm-text"
                    placeholder="DELETE"
                    aria-invalid={fieldState.invalid}
                    type="text"
                    className="border-destructive/40 focus-visible:ring-destructive"
                  />
                  <FieldDescription>
                    This confirms you understand that all your data will be
                    permanently wiped.
                  </FieldDescription>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <Field>
            <Button
              type="submit"
              variant="destructive"
              form="delete-account-form"
              disabled={deleteAccount.isPending}
            >
              {deleteAccount.isPending ? (
                <>
                  <IconLoader className="h-4 w-4 animate-spin" />
                  Deleting Account...
                </>
              ) : (
                <>
                  <IconTrash className="h-4 w-4" />
                  Permanently Delete Account
                </>
              )}
            </Button>
          </Field>
        </form>
        <Separator />
        <div className="space-y-2">
          <h2>
            <b>Wanna Sign Out ?</b>
          </h2>
          <SignOutButton />
        </div>
      </CardContent>
    </Card>
  );
}
