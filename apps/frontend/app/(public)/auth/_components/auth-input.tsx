import React from "react";

import { Input } from "@/components/ui";
import { cn } from "@/lib/utils";

export const authInputClassName =
  "h-10 rounded-xl border-white/10 bg-zinc-950/60 px-3 text-white placeholder:text-zinc-500 focus-visible:border-brand focus-visible:ring-brand/25 dark:bg-zinc-950/60";

export const AuthInput: React.FC<React.ComponentProps<typeof Input>> = ({
  className,
  ...props
}) => {
  return <Input className={cn(authInputClassName, className)} {...props} />;
};
