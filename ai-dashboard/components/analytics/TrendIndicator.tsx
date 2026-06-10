/**
 * TrendIndicator — Operational momentum visibility
 *
 * Purpose: Restrained up/down/neutral change indicators for metrics and charts.
 * Tier: Supporting context (Tier 2)
 */

import { Minus, TrendingDown, TrendingUp } from "lucide-react";

import { Text } from "@/components/ui";
import type { TrendData } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface TrendIndicatorProps {
  trend: TrendData;
  size?: "sm" | "md";
  className?: string;
}

const icons = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
};

const toneClasses = {
  up: "text-success",
  down: "text-warning",
  neutral: "text-muted-subtle",
};

export function TrendIndicator({
  trend,
  size = "sm",
  className,
}: TrendIndicatorProps) {
  const Icon = icons[trend.direction];
  const iconSize = size === "sm" ? 14 : 16;

  return (
    <div
      className={cn("flex items-center gap-2", className)}
      aria-label={`Trend: ${trend.label}`}
    >
      <Icon
        size={iconSize}
        className={cn(toneClasses[trend.direction])}
        aria-hidden="true"
      />
      <Text variant="caption">{trend.label}</Text>
    </div>
  );
}
