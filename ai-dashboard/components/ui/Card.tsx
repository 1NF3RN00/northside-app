/**
 * Card — Universal card primitive for the Northside Intelligence ecosystem
 *
 * Purpose: Premium operational hardware surfaces — unified materiality, hierarchy, interaction.
 * Variants: glass, structured, operational, executive, metric, analytics, ai
 * Related: docs/UI/Implementation/CARD-ARCHITECTURE.md
 */

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const cardVariants = cva(
  [
    "relative overflow-hidden border",
    "transition-operational",
  ],
  {
    variants: {
      variant: {
        /** Restrained glass — general containers */
        glass: [
          "bg-glass-soft border-glass-border backdrop-blur-glass",
        ],
        /** Grounded systematic — settings, config, nested content */
        structured: [
          "bg-glass-subtle border-glass-border backdrop-blur-glass-sm",
        ],
        /** Gradient glass + accent border — workflow cards, tool cards */
        operational: [
          "bg-gradient-to-br from-glass-medium to-glass-subtle",
          "border-glass-border-accent backdrop-blur-glass",
        ],
        /** Strong depth — hero panels, executive overview */
        executive: [
          "bg-glass-soft border-glass-border",
          "backdrop-blur-glass-lg shadow-panel",
        ],
        /** Tier 1 metrics — subtle elevation, scannable */
        metric: [
          "bg-glass-soft border-glass-border",
          "backdrop-blur-glass shadow-subtle",
        ],
        /** Analytics scanning — accent gradient, data density */
        analytics: [
          "bg-gradient-to-br from-glass-medium to-glass-subtle",
          "border-glass-border-accent backdrop-blur-glass shadow-subtle",
        ],
        /** AI system surfaces — restrained accent atmosphere */
        ai: [
          "bg-gradient-to-br from-accent-surface/40 to-glass-subtle",
          "border-accent-border backdrop-blur-glass",
        ],
        /** Recessed nested content within cards */
        inset: [
          "bg-overlay-dark border-glass-border",
        ],
      },
      elevation: {
        none: "",
        subtle: "shadow-subtle",
        panel: "shadow-panel",
        floating: "shadow-elevated",
      },
      interactive: {
        none: "",
        hover: [
          "hover-lift-subtle cursor-pointer",
          "hover:border-accent-border hover:shadow-accent-soft",
        ],
        active: "border-accent-border ring-1 ring-accent-focus/20",
      },
      radius: {
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        panel: "rounded-panel",
        card: "rounded-card",
        hero: "rounded-hero",
      },
      padding: {
        none: "",
        sm: "p-3",
        md: "p-4",
        lg: "p-4 sm:p-5",
        xl: "p-5 sm:p-6",
      },
      density: {
        compact: "",
        default: "",
        spacious: "",
      },
    },
    compoundVariants: [
      {
        variant: "metric",
        elevation: "none",
        class: "shadow-subtle",
      },
      {
        variant: "executive",
        elevation: "none",
        class: "shadow-panel",
      },
      {
        variant: "analytics",
        interactive: "hover",
        class: "hover:shadow-accent-soft",
      },
    ],
    defaultVariants: {
      variant: "operational",
      elevation: "none",
      interactive: "none",
      radius: "card",
      padding: "lg",
      density: "default",
    },
  },
);

export interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant,
      elevation,
      interactive,
      radius,
      padding,
      density,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn(
        cardVariants({
          variant,
          elevation,
          interactive,
          radius,
          padding,
          density,
          className,
        }),
      )}
      {...props}
    />
  ),
);

Card.displayName = "Card";

export { Card, cardVariants };
