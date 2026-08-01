import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function Textarea({ hasError, className, ...props }: TextareaProps) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full resize-none rounded-lg border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-tertiary transition-colors focus:outline-none",
        hasError
          ? "border-red-400/60 focus:border-red-400"
          : "border-border-strong focus:border-accent-dim",
        className
      )}
    />
  );
}
