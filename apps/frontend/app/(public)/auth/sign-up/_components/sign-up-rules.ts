import type { RegisterOptions } from "react-hook-form";

export type SignUpValues = {
  userName: string;
  email: string;
  password: string;
  acceptTerms: boolean;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const signUpRules = {
  userName: {
    required: "Username must be at least 3 characters.",
    minLength: { value: 3, message: "Username must be at least 3 characters." },
    maxLength: {
      value: 20,
      message: "Username must be at most 20 characters.",
    },
    pattern: {
      value: /^[a-zA-Z0-9_]+$/,
      message: "Use only letters, numbers and underscores.",
    },
  },
  email: {
    required: "Enter a valid email address.",
    pattern: { value: EMAIL_REGEX, message: "Enter a valid email address." },
  },
  password: {
    required: "Password must be at least 8 characters.",
    minLength: { value: 8, message: "Password must be at least 8 characters." },
    validate: (value) =>
      /\d/.test(String(value)) || "Password must include at least one number.",
  },
  acceptTerms: {
    validate: (value) =>
      value === true || "You must agree to the Terms and Privacy Policy.",
  },
} satisfies Record<keyof SignUpValues, RegisterOptions<SignUpValues>>;
