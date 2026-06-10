/**
 * AnalyticsGrid — Layout system for operational intelligence surfaces
 *
 * Purpose: Tokenized grid layouts for metrics, charts, and mixed analytics rows.
 */

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const analyticsGridVariants = cva("grid", {
  variants: {
    layout: {
      /** Primary KPI row — 1→2→4 cols */
      metrics: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-analytics-gap",
      /** Scanning analytics — 1→2→5 cols */
      scanning: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-analytics-gap",
      /** Chart panels — 1→2 cols */
      charts: "grid-cols-1 lg:grid-cols-2 gap-analytics-gap-lg",
      /** Executive overview — hero metric + charts */
      executive: "grid-cols-1 xl:grid-cols-3 gap-analytics-gap-lg",
      /** Full-width stack */
      stack: "grid-cols-1 gap-analytics-gap-lg",
    },
  },
  defaultVariants: {
    layout: "stack",
  },
});

export interface AnalyticsGridProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof analyticsGridVariants> {}

export const AnalyticsGrid = forwardRef<HTMLDivElement, AnalyticsGridProps>(
  ({ className, layout, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(analyticsGridVariants({ layout, className }))}
      {...props}
    />
  ),
);

AnalyticsGrid.displayName = "AnalyticsGrid";

export { analyticsGridVariants };
