/**
 * AnalyticsSection — Grouped operational intelligence block
 *
 * Purpose: Section wrapper with label for analytics page regions.
 */

import { Label } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface AnalyticsSectionProps {
  label: string;
  children: React.ReactNode;
  className?: string;
}

export function AnalyticsSection({
  label,
  children,
  className,
}: AnalyticsSectionProps) {
  return (
    <section className={cn("space-y-analytics-section", className)}>
      <Label tone="muted" size="sm">
        {label}
      </Label>
      {children}
    </section>
  );
}
