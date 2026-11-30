"use client";

import { useForm } from "react-hook-form";

import { Button, FieldGroup } from "@/components/ui";
import { pageRoutes } from "@/config";

import {
  AuthCard,
  AuthCheckboxField,
  AuthSwitchLink,
  AuthTextField,
  GoogleButton,
  OrDivider,
} from "../../_components";
import { type SignUpValues, signUpRules } from "./sign-up-rules";

export const SignUpForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignUpValues>({
    mode: "onTouched",
    defaultValues: {
      userName: "",
      email: "",
      password: "",
      acceptTerms: false,
    },
  });

  const onSubmit = async (values: SignUpValues) => {
    console.log(values);
  };

  return (
    <AuthCard title="Create your account">
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup className="gap-4">
          <AuthTextField
            control={control}
            name="userName"
            rules={signUpRules.userName}
            label="Username"
            autoComplete="username"
            description="This is how other people will see you."
          />

          <AuthTextField
            control={control}
            name="email"
            rules={signUpRules.email}
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />

          <AuthTextField
            control={control}
            name="password"
            rules={signUpRules.password}
            label="Password"
            type="password"
            autoComplete="new-password"
            description="At least 8 characters, with a number."
          />

          <AuthCheckboxField
            control={control}
            name="acceptTerms"
            rules={signUpRules.acceptTerms}
            label="I agree to the Terms and Privacy Policy"
          />

          <Button
            type="submit"
            variant="mainBlue"
            disabled={isSubmitting}
            className="h-10 w-full font-semibold"
          >
            {isSubmitting ? "Creating account…" : "Create account"}
          </Button>

          <OrDivider />

          <GoogleButton label="Sign up with Google" />
        </FieldGroup>
      </form>

      <AuthSwitchLink
        text="Already have an account?"
        linkText="Log in"
        href={`/${pageRoutes.signIn}`}
      />
    </AuthCard>
  );
};
