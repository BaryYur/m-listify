import type { RegisterOptions } from "react-hook-form";

export type SignInValues = {
  email: string;
  password: string;
  rememberMe: boolean;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const signInRules = {
  email: {
    required: "Enter a valid email address.",
    pattern: { value: EMAIL_REGEX, message: "Enter a valid email address." },
  },
  password: {
    required: "Enter your password.",
  },
} satisfies Partial<Record<keyof SignInValues, RegisterOptions<SignInValues>>>;
