/**
 * DistributionChart — Segmented operational breakdown
 *
 * Purpose: Tactical visibility into sentiment, urgency, and risk distribution.
 * Tier: Tier 2 supporting context.
 */

"use client";

import { Label, Text } from "@/components/ui";
import type { DistributionSegment } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface DistributionChartProps {
  title: string;
  segments: DistributionSegment[];
  className?: string;
}

const segmentColors = {
  accent: "bg-accent/60",
  success: "bg-success/60",
  warning: "bg-warning/60",
  destructive: "bg-destructive/60",
  muted: "bg-glass-medium",
};

const labelColors = {
  accent: "text-accent-muted",
  success: "text-success",
  warning: "text-warning",
  destructive: "text-destructive",
  muted: "text-muted-subtle",
};

export function DistributionChart({
  title,
  segments,
  className,
}: DistributionChartProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0);

  if (total === 0) {
    return (
      <div className={cn("space-y-3", className)}>
        <Label tone="muted" size="sm">
          {title}
        </Label>
        <Text variant="caption">No data recorded</Text>
      </div>
    );
  }

  return (
    <div className={cn("space-y-4", className)}>
      <Label tone="muted" size="sm">
        {title}
      </Label>

      {/* Segmented bar */}
      <div
        className="flex h-2 overflow-hidden rounded-full bg-glass-subtle"
        role="meter"
        aria-label={title}
        aria-valuenow={total}
        aria-valuemin={0}
      >
        {segments.map((segment) => {
          const width = (segment.value / total) * 100;
          if (width === 0) return null;
          return (
            <div
              key={segment.id}
              className={cn(
                "h-full transition-operational animate-metric-enter",
                segmentColors[segment.tone ?? "muted"],
              )}
              style={{ width: `${width}%` }}
              title={`${segment.label}: ${segment.value}`}
            />
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {segments.map((segment) => (
          <div key={segment.id} className="flex items-center gap-2">
            <span
              className={cn(
                "size-2 rounded-full",
                segmentColors[segment.tone ?? "muted"],
              )}
              aria-hidden="true"
            />
            <Text variant="caption">
              <span className={labelColors[segment.tone ?? "muted"]}>
                {segment.label}
              </span>
              {" · "}
              <span className="tabular-nums text-foreground">
                {segment.value}
              </span>
            </Text>
          </div>
        ))}
      </div>
    </div>
  );
}
