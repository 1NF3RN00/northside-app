/**
 * OperationalChart — Restrained area/line chart for tactical visibility
 *
 * Purpose: Executive-grade time series without vanity chart aesthetics.
 * Tier: Tier 2 supporting operational context.
 */

"use client";

import { Label, Text } from "@/components/ui";
import type { TimeSeriesPoint } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface OperationalChartProps {
  title?: string;
  description?: string;
  data: TimeSeriesPoint[];
  tone?: "accent" | "success" | "warning";
  className?: string;
  showLabels?: boolean;
}

const toneStroke = {
  accent: "stroke-accent",
  success: "stroke-success",
  warning: "stroke-warning",
};

const toneFill = {
  accent: "fill-accent/8",
  success: "fill-success/8",
  warning: "fill-warning/8",
};

export function OperationalChart({
  title,
  description,
  data,
  tone = "accent",
  className,
  showLabels = true,
}: OperationalChartProps) {
  const width = 400;
  const height = 120;
  const paddingX = 8;
  const paddingY = 12;
  const maxValue = Math.max(...data.map((d) => d.value), 1);

  const points = data.map((d, i) => {
    const x =
      paddingX + (i / Math.max(data.length - 1, 1)) * (width - paddingX * 2);
    const y =
      paddingY +
      (1 - d.value / maxValue) * (height - paddingY * 2);
    return { x, y, ...d };
  });

  const linePath = points.map((p) => `${p.x},${p.y}`).join(" ");
  const areaPath = `${paddingX},${height - paddingY} ${linePath} ${width - paddingX},${height - paddingY}`;

  const total = data.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className={cn("flex flex-col gap-4", className)}>
      {(title || description) && (
        <div className="flex items-start justify-between gap-4">
          <div>
            {title && (
              <Label tone="muted" size="sm">
                {title}
              </Label>
            )}
            {description && (
              <Text variant="caption" className="mt-1 block">
                {description}
              </Text>
            )}
          </div>
          <Text variant="caption" className="tabular-nums">
            {total} total
          </Text>
        </div>
      )}

      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-chart-md"
          role="img"
          aria-label={title ? `${title} chart` : "Operational chart"}
        >
          {/* Grid lines — minimal */}
          {[0.25, 0.5, 0.75].map((ratio) => (
            <line
              key={ratio}
              x1={paddingX}
              x2={width - paddingX}
              y1={paddingY + ratio * (height - paddingY * 2)}
              y2={paddingY + ratio * (height - paddingY * 2)}
              className="stroke-white/10"
              strokeWidth="0.5"
              strokeDasharray="4 4"
            />
          ))}

          <polygon
            points={areaPath}
            className={cn(toneFill[tone], "transition-operational")}
          />
          <polyline
            points={linePath}
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn(toneStroke[tone], "animate-chart-draw")}
          />

          {points.map((p, i) => (
            <circle
              key={i}
              cx={p.x}
              cy={p.y}
              r={p.value > 0 ? 3 : 0}
              className={cn(toneStroke[tone].replace("stroke-", "fill-"))}
            />
          ))}
        </svg>

        {showLabels && data.length > 0 && (
          <div className="mt-2 flex justify-between gap-1">
            {data.map((d) => (
              <span
                key={d.label + d.timestamp}
                className="flex-1 text-center text-caption text-muted-quiet"
              >
                {d.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
