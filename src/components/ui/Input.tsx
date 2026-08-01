import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function Input({ hasError, className, ...props }: InputProps) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-lg border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary transition-colors focus:outline-none",
        hasError
          ? "border-red-400/60 focus:border-red-400"
          : "border-border-strong focus:border-accent-dim",
        className
      )}
    />
  );
}
