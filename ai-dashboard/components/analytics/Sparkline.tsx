/**
 * Sparkline — Inline operational movement chart
 *
 * Purpose: Minimal SVG trend line for KPI cards — no axis clutter.
 * Tier: Supporting context embedded in metrics.
 */

"use client";

import { normalizeSparkline } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface SparklineProps {
  values: number[];
  className?: string;
  tone?: "accent" | "success" | "warning" | "destructive";
  height?: number;
  animated?: boolean;
}

const toneColors = {
  accent: "stroke-accent",
  success: "stroke-success",
  warning: "stroke-warning",
  destructive: "stroke-destructive",
};

const fillColors = {
  accent: "fill-accent/10",
  success: "fill-success/10",
  warning: "fill-warning/10",
  destructive: "fill-destructive/10",
};

export function Sparkline({
  values,
  className,
  tone = "accent",
  height = 32,
  animated = true,
}: SparklineProps) {
  if (values.length < 2) return null;

  const width = 120;
  const normalized = normalizeSparkline(values);
  const padding = 2;

  const points = normalized
    .map((v, i) => {
      const x = padding + (i / (normalized.length - 1)) * (width - padding * 2);
      const y = padding + (1 - v) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `${padding},${height - padding} ${points} ${width - padding},${height - padding}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn("w-full max-w-[7.5rem]", className)}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <polygon
        points={areaPoints}
        className={cn(fillColors[tone], "transition-operational")}
      />
      <polyline
        points={points}
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn(
          toneColors[tone],
          animated && "animate-chart-draw",
        )}
      />
    </svg>
  );
}
