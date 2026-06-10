/**
 * AI Status Indicator — Quiet operational state badge
 *
 * Purpose: Embedded status visibility without dominating the interface.
 * Related: docs/UI/Implementation/AI-ARCHITECTURE.md
 */

import { cn } from "@/lib/utils";

export type AIStatus = "operational" | "processing" | "offline" | "degraded";

const statusConfig: Record<
  AIStatus,
  { label: string; dot: string; surface: string }
> = {
  operational: {
    label: "Operational",
    dot: "bg-success animate-live-pulse",
    surface: "border-success/30 bg-success-surface text-green-300",
  },
  processing: {
    label: "Processing",
    dot: "bg-accent animate-live-pulse",
    surface: "border-accent-border bg-accent-surface text-accent-muted",
  },
  offline: {
    label: "Offline",
    dot: "bg-muted-quiet",
    surface: "border-glass-border bg-glass-subtle text-muted-subtle",
  },
  degraded: {
    label: "Degraded",
    dot: "bg-warning",
    surface: "border-warning/30 bg-warning-surface text-yellow-300",
  },
};

export interface AIStatusIndicatorProps {
  status: AIStatus;
  label?: string;
  className?: string;
}

export function AIStatusIndicator({
  status,
  label,
  className,
}: AIStatusIndicatorProps) {
  const config = statusConfig[status];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-caption font-semibold uppercase tracking-label-tight",
        config.surface,
        className,
      )}
    >
      <span className={cn("size-2 rounded-full", config.dot)} aria-hidden="true" />
      {label ?? config.label}
    </span>
  );
}
