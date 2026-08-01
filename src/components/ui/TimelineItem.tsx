import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TimelineItemProps {
  period: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
  isLast?: boolean;
}

export function TimelineItem({
  period,
  title,
  subtitle,
  children,
  isLast,
}: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex gap-6 pb-12 last:pb-0"
    >
      <div className="flex flex-col items-center">
        <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full border-2 border-accent bg-base shadow-glow-sm" />
        {!isLast && (
          <span className={cn("mt-2 w-px flex-1 bg-border-strong")} />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 pb-2">
        <span className="font-mono text-xs text-text-tertiary">{period}</span>
        <h3 className="font-display text-lg font-medium text-text-primary">
          {title}
        </h3>
        <p className="font-mono text-xs text-signature">{subtitle}</p>
        {children}
      </div>
    </motion.div>
  );
}
