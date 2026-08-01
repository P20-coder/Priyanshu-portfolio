import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "accent" | "signature";

interface BadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

const toneStyles: Record<Tone, string> = {
  neutral: "border-border-strong text-text-secondary bg-surface",
  accent: "border-accent-dim/40 text-accent-hover bg-accent-subtle",
  signature: "border-signature-dim/40 text-signature bg-signature-subtle",
};

export function Badge({ children, tone = "neutral", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-xs tracking-wide",
        toneStyles[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
