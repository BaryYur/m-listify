"use client";

import React, { useState } from "react";

import { AuthInput } from "./auth-input";

import { Eye, EyeOff } from "lucide-react";

export const PasswordInput: React.FC<
  Omit<React.ComponentProps<typeof AuthInput>, "type">
> = (props) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative">
      <AuthInput
        type={isVisible ? "text" : "password"}
        className="pr-11"
        {...props}
      />

      <button
        type="button"
        onClick={() => setIsVisible((prev) => !prev)}
        aria-label={isVisible ? "Hide password" : "Show password"}
        aria-pressed={isVisible}
        className="focus-visible:ring-brand/50 absolute top-1/2 right-1 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-zinc-400 transition-colors hover:text-white focus-visible:ring-3"
      >
        {isVisible ? (
          <EyeOff className="size-4" aria-hidden />
        ) : (
          <Eye className="size-4" aria-hidden />
        )}
      </button>
    </div>
  );
};
