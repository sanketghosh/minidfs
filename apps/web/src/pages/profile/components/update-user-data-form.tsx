// Packages
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconLoader, IconPhoto, IconUserEdit } from "@tabler/icons-react";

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
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { toast } from "@/components/ui/toast";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

// Local Modules
import { ProfileFormSchema, type ProfileFormValues } from "@minidfs/schemas";
import { useUpdateProfileAction } from "@/pages/profile/actions/use-update-profile-action";

interface UpdateUserDataProps {
  initialValues: {
    name: string;
    image?: string | null;
    email: string;
  };
}

export function UpdateUserDataForm({ initialValues }: UpdateUserDataProps) {
  const updateProfile = useUpdateProfileAction();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(ProfileFormSchema),
    defaultValues: {
      name: initialValues.name || "",
      image: initialValues.image || "",
    },
  });

  async function updateUserDataHandler(data: ProfileFormValues) {
    try {
      await updateProfile.mutateAsync(data);
      toast.add({
        title: "SUCCESS!",
        description: "Profile data has been updated.",
      });
    } catch (error) {
      toast.add({
        title: "FAILED!",
        description:
          error instanceof Error ? error.message : "Failed to update profile.",
      });
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-sans">
          <IconUserEdit className="text-primary h-5 w-5" /> Edit Profile
        </CardTitle>
        <CardDescription>
          Update your public profile information and avatar image.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <h1>
          Current Name: <b>{initialValues.name}</b>
        </h1>
        <Separator />
        <form
          onSubmit={form.handleSubmit(updateUserDataHandler)}
          id="update-user-data"
        >
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="update-user-data-name">Name</FieldLabel>
                  <Input
                    {...field}
                    id="update-user-data-name"
                    aria-invalid={fieldState.invalid}
                    type="text"
                    // autoComplete="off"
                    placeholder="Jasveer Dutt"
                    disabled={updateProfile.isPending}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="image"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="update-user-data-password" className="">
                    Avatar Image URL
                  </FieldLabel>
                  <FieldLabel
                    htmlFor="update-user-data-password"
                    className="bg-muted flex h-36 w-full flex-col items-center justify-center gap-2 rounded-lg border"
                  >
                    <IconPhoto className="text-muted-foreground h-16 w-16" />
                  </FieldLabel>
                  <Input
                    {...field}
                    type="file"
                    id="update-user-data-password"
                    aria-invalid={fieldState.invalid}
                    placeholder="https://example.com/avatar.jpg"
                    disabled={updateProfile.isPending}
                    className="hidden"
                  />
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
            form="update-user-data"
            disabled={updateProfile.isPending}
          >
            {!updateProfile.isPending ? (
              "Update User Data"
            ) : (
              <>
                <IconLoader className="mr-2 h-3.5 w-3.5 animate-spin" />
                Updating Data
              </>
            )}
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
