import { cn } from "@/lib/utils";

interface StatusChipProps {
  label: string;
  className?: string;
}

/**
 * The page's signature micro-element: a terminal/uptime-style status
 * readout instead of a generic "available" badge. Pulses gently to
 * read as "live" without being distracting.
 */
export function StatusChip({ label, className }: StatusChipProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2.5 rounded-full border border-border-strong bg-surface/80 py-1.5 pl-2.5 pr-4 backdrop-blur-sm",
        className
      )}
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-online opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-status-online" />
      </span>
      <span className="font-mono text-xs text-text-secondary">{label}</span>
    </div>
  );
}
