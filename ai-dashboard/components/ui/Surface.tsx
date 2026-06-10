/**
 * Surface — Core materiality primitive
 *
 * Purpose: Glass, elevated, structured, and operational surface variants.
 * Related: Panel, Card, docs/UI/Philosophy/MATERIALITY-SYSTEM.md
 */

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const surfaceVariants = cva(
  ["relative overflow-hidden", "border", "transition-operational"],
  {
    variants: {
      variant: {
        glass: [
          "bg-glass-soft",
          "border-glass-border",
          "backdrop-blur-glass",
        ],
        elevated: [
          "bg-glass-soft",
          "border-glass-border",
          "backdrop-blur-glass-lg",
          "shadow-panel",
        ],
        structured: [
          "bg-glass-subtle",
          "border-glass-border",
          "backdrop-blur-glass-sm",
        ],
        operational: [
          "bg-gradient-to-br from-glass-medium to-glass-subtle",
          "border-glass-border-accent",
          "backdrop-blur-glass",
        ],
        nav: [
          "bg-overlay-nav",
          "border-glass-border",
          "backdrop-blur-glass-lg",
          "shadow-nav shadow-accent-soft",
        ],
        inset: [
          "bg-overlay-dark",
          "border-glass-border",
        ],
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
    },
    defaultVariants: {
      variant: "glass",
      radius: "card",
      padding: "lg",
    },
  },
);

export interface SurfaceProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof surfaceVariants> {}

const Surface = forwardRef<HTMLDivElement, SurfaceProps>(
  ({ className, variant, radius, padding, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(surfaceVariants({ variant, radius, padding, className }))}
      {...props}
    />
  ),
);

Surface.displayName = "Surface";

export { Surface, surfaceVariants };
