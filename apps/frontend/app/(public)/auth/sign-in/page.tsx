import type { Metadata } from "next";

import { SignInForm } from "./_components/sign-in-form";

export const metadata: Metadata = {
  title: "Log in · Listify",
};

export default function SignInPage() {
  return <SignInForm />;
}
