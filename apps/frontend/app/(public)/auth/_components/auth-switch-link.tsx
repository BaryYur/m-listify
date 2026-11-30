import React from "react";

import Link from "next/link";

type AuthSwitchLinkProps = {
  text: string;
  linkText: string;
  href: string;
};

export const AuthSwitchLink: React.FC<AuthSwitchLinkProps> = ({
  text,
  linkText,
  href,
}) => {
  return (
    <p className="mt-6 text-center text-sm text-zinc-400">
      {text}{" "}
      <Link
        href={href}
        className="text-brand hover:text-brand-hover focus-visible:ring-brand/50 rounded-sm font-semibold focus-visible:ring-3"
      >
        {linkText}
      </Link>
    </p>
  );
};
