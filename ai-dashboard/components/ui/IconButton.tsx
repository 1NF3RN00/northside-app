/**
 * IconButton — Compact icon-only action primitive
 *
 * Purpose: Navigation triggers, tool actions, compact controls.
 * Related: Button, Surface
 */

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const iconButtonVariants = cva(
  [
    "inline-flex items-center justify-center",
    "rounded-md",
    "border border-glass-border",
    "transition-operational",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-focus",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        default: [
          "bg-overlay-darker",
          "backdrop-blur-glass-lg",
          "shadow-nav shadow-accent-soft",
          "hover:bg-overlay-nav",
        ],
        ghost: [
          "bg-glass-subtle",
          "border-glass-border",
          "hover:bg-glass-medium",
        ],
        accent: [
          "bg-accent-surface",
          "border-accent-border",
          "text-accent-muted",
          "hover:bg-accent/20",
        ],
      },
      size: {
        sm: "size-8",
        md: "size-icon-button",
        lg: "size-icon-button-lg",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {}

const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(iconButtonVariants({ variant, size, className }))}
      {...props}
    />
  ),
);

IconButton.displayName = "IconButton";

export { IconButton, iconButtonVariants };
