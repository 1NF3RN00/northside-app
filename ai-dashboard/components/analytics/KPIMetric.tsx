/**
 * KPIMetric — Executive operational KPI surface
 *
 * Purpose: Tier 1/2 metric with trend, sparkline, and live status.
 * Replaces scattered metric card patterns with unified analytics identity.
 */

"use client";

import Link from "next/link";

import { Card, Label, Metric } from "@/components/ui";
import { LiveIndicator } from "@/components/dashboard/LiveIndicator";
import type { OperationalKPI } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { CardHeader } from "@/components/cards";
import { Sparkline } from "./Sparkline";
import { TrendIndicator } from "./TrendIndicator";

export interface KPIMetricProps {
  kpi: OperationalKPI;
  variant?: "metric" | "analytics";
  className?: string;
  loading?: boolean;
}

export function KPIMetric({
  kpi,
  variant = "metric",
  className,
  loading = false,
}: KPIMetricProps) {
  if (loading) {
    return (
      <Card
        variant={variant}
        padding="md"
        className={cn("h-40 animate-pulse", className)}
        aria-hidden="true"
      />
    );
  }

  const content = (
    <Card
      variant={variant}
      padding="md"
      interactive={kpi.href ? "hover" : "none"}
      className={cn("flex flex-col gap-5 group", className)}
    >
      <CardHeader>
        <Label tone="muted" size="sm">
          {kpi.label}
        </Label>
        <div className="flex items-center gap-2">
          {kpi.sparkline && kpi.sparkline.length >= 2 && (
            <Sparkline
              values={kpi.sparkline}
              tone={
                kpi.status === "attention"
                  ? "warning"
                  : kpi.status === "operational"
                    ? "success"
                    : "accent"
              }
              className="opacity-70 group-hover:opacity-100 transition-operational"
            />
          )}
          {kpi.status && (
            <LiveIndicator status={kpi.status} label={kpi.label} />
          )}
        </div>
      </CardHeader>

      <Metric size="lg" className="animate-metric-enter">
        {kpi.value}
      </Metric>

      {kpi.trend && <TrendIndicator trend={kpi.trend} />}
    </Card>
  );

  if (kpi.href) {
    return (
      <Link href={kpi.href} className="block">
        {content}
      </Link>
    );
  }

  return content;
}
