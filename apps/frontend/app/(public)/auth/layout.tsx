import { ReactNode } from "react";

import Link from "next/link";

import { Logo } from "@/components/logo";
import { pageRoutes } from "@/config";

import { AuthBackground } from "./_components";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="dark text-foreground relative isolate flex min-h-screen flex-col items-center justify-center gap-8 px-4 py-12">
      <AuthBackground />

      <Link
        href={pageRoutes.app.index}
        aria-label="Listify home"
        className="focus-visible:ring-brand/50 rounded-md hover:opacity-80 focus-visible:ring-3"
      >
        <Logo />
      </Link>

      {children}
    </main>
  );
}
