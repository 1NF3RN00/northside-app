/**
 * LiveIndicator — Live infrastructure status pulse
 *
 * Purpose: Subtle movement implying continuously operational systems.
 */

import { cn } from "@/lib/utils";
import type { SystemStatus } from "@/lib/dashboard/types";

const statusColors: Record<SystemStatus, string> = {
  operational: "bg-success",
  active: "bg-accent",
  standby: "bg-muted-quiet",
  attention: "bg-warning",
};

export interface LiveIndicatorProps {
  status: SystemStatus;
  className?: string;
  label?: string;
}

export function LiveIndicator({ status, className, label }: LiveIndicatorProps) {
  const isLive = status === "operational" || status === "active";

  return (
    <span
      className={cn("relative inline-flex size-3", className)}
      role="status"
      aria-label={label ?? `System ${status}`}
    >
      {isLive && (
        <span
          className={cn(
            "absolute inset-0 rounded-full animate-live-ring",
            statusColors[status],
            "opacity-40",
          )}
          aria-hidden="true"
        />
      )}
      <span
        className={cn(
          "relative inline-flex size-3 rounded-full",
          statusColors[status],
          isLive && "animate-live-pulse",
        )}
      />
    </span>
  );
}

export interface LiveStatusBadgeProps {
  status: SystemStatus;
  label: string;
  className?: string;
}

export function LiveStatusBadge({ status, label, className }: LiveStatusBadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full",
        "border border-glass-border bg-glass-subtle px-4 py-1.5",
        className,
      )}
    >
      <LiveIndicator status={status} label={label} />
      <span className="text-caption font-medium text-muted">{label}</span>
    </div>
  );
}
