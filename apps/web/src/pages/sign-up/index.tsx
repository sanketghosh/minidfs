// local modules
import { SignUpSchema, type SignUpFieldValues } from "@minidfs/schemas";

// packages
import { cn } from "cn";
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

// components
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
import { Input } from "@/components/ui/input";
import { Button, buttonVariants } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { useMutation } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";

// action
// actions
export const signUpAction = async (payload: SignUpFieldValues) => {
  const parsed = SignUpSchema.safeParse(payload);

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Not a valid input.");
  }

  const { email, password, name, confirmPassword } = parsed.data;

  const res = await authClient.signUp.email({
    name: name,
    email: email,
    password: confirmPassword,
    callbackURL: "/dashboard",
  });
  return res;
};

export default function SignUp() {
  const navigate = useNavigate();

  const form = useForm<SignUpFieldValues>({
    resolver: zodResolver(SignUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const mutation = useMutation({
    mutationKey: ["sign-up-mutation-key"],
    mutationFn: signUpAction,
    onSuccess: () => {
      toast.add({
        title: "SUCCESS!",
        description: "Sign Up Complete.",
      });
      navigate("/dashboard");
    },
    onError: () => {
      toast.add({
        title: "FAILED!",
        description: "Could not sign up.",
      });
    },
  });

  function formSignUpHandler(data: SignUpFieldValues) {
    mutation.mutate(data);
  }

  return (
    <Card className="w-[400px] md:w-[450px]">
      <CardHeader>
        <CardTitle className="font-sans">Sign Up</CardTitle>
        <CardDescription>Enter your details and get started.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(formSignUpHandler)} id="sign-up-form">
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="sign-up-form-name">Name</FieldLabel>
                  <Input
                    {...field}
                    id="sign-up-form-name"
                    aria-invalid={fieldState.invalid}
                    type="text"
                    autoComplete="off"
                    placeholder="Jasveer Dutt"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="sign-up-form-email">Email</FieldLabel>
                  <Input
                    {...field}
                    id="sign-up-form-email"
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
                  <FieldLabel htmlFor="sign-up-form-password">
                    Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="sign-up-form-password"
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
            <Controller
              name="confirmPassword"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="sign-up-form-confirm-password">
                    Confirm Password
                  </FieldLabel>
                  <Input
                    {...field}
                    id="sign-up-form-confirm-password"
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
        <Field>
          <Button
            type="submit"
            className={"w-full"}
            // onClick={() => form.reset()}
            form="sign-up-form"
          >
            Sign Up
          </Button>
          <Link
            to={"/auth/sign-in"}
            className={cn(
              buttonVariants({
                size: "default",
                variant: "secondary",
              }),
              "w-full",
            )}
          >
            Go To Sign In
          </Link>
        </Field>
      </CardFooter>
    </Card>
  );
}
