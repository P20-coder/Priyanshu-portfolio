import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}

export function FormField({ label, htmlFor, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={htmlFor}
        className="font-mono text-xs uppercase tracking-[0.14em] text-text-tertiary"
      >
        {label}
      </label>
      {children}
      <p
        className={cn(
          "min-h-[1rem] text-xs text-red-400 transition-opacity",
          error ? "opacity-100" : "opacity-0"
        )}
        role="alert"
      >
        {error || " "}
      </p>
    </div>
  );
}
