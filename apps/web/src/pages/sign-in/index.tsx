// Local Modules
import { useMutation } from "@tanstack/react-query";
import { SignInSchema, type SignInFieldValues } from "@minidfs/schemas";
import { useSignInAction } from "@/pages/sign-in/actions/use-sign-up-action";

// Packages
import { cn } from "cn";
import { Link, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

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
import { Button, buttonVariants } from "@/components/ui/button";

export default function SignIn() {
  const navigate = useNavigate();

  const form = useForm<SignInFieldValues>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const mutation = useMutation({
    mutationKey: ["sign-in-mutation-key"],
    mutationFn: useSignInAction,
    onSuccess: () => {
      toast.add({
        title: "SUCCESS!",
        description: "Sign In Complete.",
      });
      navigate("/dashboard");
    },
    onError: () => {
      toast.add({
        title: "FAILED!",
        description: "Could not sign in.",
      });
    },
  });

  function formSignInHandler(data: SignInFieldValues) {
    mutation.mutate(data);
  }

  return (
    <Card className="w-[400px] md:w-[450px]">
      <CardHeader>
        <CardTitle className="font-sans">Sign In</CardTitle>
        <CardDescription>
          Restart from where you left last time.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(formSignInHandler)} id="sign-in-form">
          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="sign-in-form-email">Email</FieldLabel>
                  <Input
                    {...field}
                    id="sign-in-form-email"
                    aria-invalid={fieldState.invalid}
                    type="email"
                    autoComplete="off"
                    placeholder="jas@mail.com"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Controller
              name="password"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="sign-in-form-password">
                    Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="sign-in-form-password"
                    aria-invalid={fieldState.invalid}
                    type="password"
                    autoComplete="off"
                    placeholder="kjhdo8892ndku"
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
            // onClick={() => form.reset()}
            form="sign-in-form"
          >
            Sign In
          </Button>
          <Link
            to={"/auth/sign-up"}
            className={cn(
              buttonVariants({
                size: "default",
                variant: "secondary",
              }),
              "w-full",
            )}
          >
            Go To Sign Up
          </Link>
        </Field>
      </CardFooter>
    </Card>
  );
}
