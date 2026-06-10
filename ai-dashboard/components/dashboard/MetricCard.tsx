/**
 * MetricCard — Dashboard operational metric with live indicator
 *
 * Purpose: Tier 1 metrics using unified analytics trend system.
 */

"use client";

import Link from "next/link";

import { TrendIndicator } from "@/components/analytics";
import { Card, Label, Metric } from "@/components/ui";
import type { OperationalMetric } from "@/lib/dashboard/types";
import { cn } from "@/lib/utils";
import { LiveIndicator } from "./LiveIndicator";

export interface MetricCardProps {
  metric: OperationalMetric;
  className?: string;
}

export function MetricCard({ metric, className }: MetricCardProps) {
  const content = (
    <Card
      variant="metric"
      radius="panel"
      padding="lg"
      interactive={metric.href ? "hover" : "none"}
      className={cn("flex min-h-36 flex-col gap-4 overflow-visible", className)}
    >
      <div className="flex items-start justify-between gap-3 min-w-0">
        <Label tone="muted" size="md" className="min-w-0">
          {metric.label}
        </Label>
        <LiveIndicator
          status={metric.status}
          label={metric.label}
          className="shrink-0"
        />
      </div>

      <Metric size="sm" className="animate-metric-enter">
        {metric.value}
      </Metric>

      {metric.trend && <TrendIndicator trend={metric.trend} />}
    </Card>
  );

  if (metric.href) {
    return (
      <Link href={metric.href} className="block">
        {content}
      </Link>
    );
  }

  return content;
}
