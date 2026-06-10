/**
 * AnalyticsCard — Analytics scanning metric surface
 *
 * Purpose: Data-dense operational analytics — delegates to KPIMetric when possible.
 * @deprecated Prefer KPIMetric from @/components/analytics for new implementations.
 */

import type { LucideIcon } from "lucide-react";

import { KPIMetric } from "@/components/analytics";
import type { OperationalKPI } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface AnalyticsCardProps {
  title: string;
  value: string | number;
  icon?: LucideIcon;
  iconTone?: "default" | "accent" | "success" | "warning" | "destructive";
  className?: string;
  loading?: boolean;
  trend?: OperationalKPI["trend"];
  status?: OperationalKPI["status"];
}

export function AnalyticsCard({
  title,
  value,
  className,
  loading = false,
  trend,
  status,
}: AnalyticsCardProps) {
  const kpi: OperationalKPI = {
    id: title.toLowerCase().replace(/\s+/g, "-"),
    label: title,
    value,
    trend,
    status,
  };

  return (
    <KPIMetric
      kpi={kpi}
      variant="analytics"
      loading={loading}
      className={cn(className)}
    />
  );
}
