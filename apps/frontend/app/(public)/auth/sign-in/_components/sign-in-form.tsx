"use client";

import Link from "next/link";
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
import { type SignInValues, signInRules } from "./sign-in-rules";

export const SignInForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignInValues>({
    mode: "onTouched",
    defaultValues: { email: "", password: "", rememberMe: true },
  });

  const onSubmit = async (values: SignInValues) => {
    console.log(values);
  };

  return (
    <AuthCard title="Log in">
      <form noValidate onSubmit={handleSubmit(onSubmit)}>
        <FieldGroup className="gap-4">
          <AuthTextField
            control={control}
            name="email"
            rules={signInRules.email}
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />

          <AuthTextField
            control={control}
            name="password"
            rules={signInRules.password}
            label="Password"
            type="password"
            autoComplete="current-password"
          />

          <div className="flex items-center justify-between gap-4">
            <AuthCheckboxField
              control={control}
              name="rememberMe"
              label="Remember me"
            />

            <Link
              href={`/${pageRoutes.forgotPassword}`}
              className="text-brand hover:text-brand-hover focus-visible:ring-brand/50 rounded-sm text-sm font-medium focus-visible:ring-3"
            >
              Forgot password?
            </Link>
          </div>

          <Button
            type="submit"
            variant="mainBlue"
            disabled={isSubmitting}
            className="h-10 w-full font-semibold"
          >
            {isSubmitting ? "Logging in…" : "Log in"}
          </Button>

          <OrDivider />

          <GoogleButton label="Continue with Google" />
        </FieldGroup>
      </form>

      <AuthSwitchLink
        text="Don't have an account?"
        linkText="Sign up"
        href={`/${pageRoutes.signUp}`}
      />
    </AuthCard>
  );
};
