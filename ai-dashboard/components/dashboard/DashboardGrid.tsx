/**
 * DashboardGrid — Hierarchy-driven modular grid system
 *
 * Purpose: Responsive dashboard structure with operational spacing.
 * Variants map to metric hierarchy tiers.
 */

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const gridVariants = cva("grid", {
  variants: {
    variant: {
      /** Tier 1 — primary operational metrics */
      metrics:
        "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-dashboard-gap lg:gap-dashboard-gap-lg",
      /** Tier 2 — executive panels */
      panels:
        "grid-cols-1 xl:grid-cols-2 gap-dashboard-gap-lg",
      /** Tier 2 — workflow cards */
      workflows:
        "grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-dashboard-gap lg:gap-dashboard-gap-lg",
      /** Full-width single column */
      stack: "grid-cols-1 gap-dashboard-gap-lg",
    },
  },
  defaultVariants: {
    variant: "stack",
  },
});

export interface DashboardGridProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof gridVariants> {}

const DashboardGrid = forwardRef<HTMLDivElement, DashboardGridProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(gridVariants({ variant, className }))}
      {...props}
    />
  ),
);

DashboardGrid.displayName = "DashboardGrid";

export { DashboardGrid, gridVariants };
