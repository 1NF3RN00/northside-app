/**
 * Button — Primary interaction primitive
 *
 * Purpose: Unified action system for all operational interactions.
 * Variants: primary, secondary, destructive, ghost, operational, link
 * Related: docs/UI/Implementation/PRIMITIVES-REFERENCE.md
 */

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "font-black text-body-lg",
    "rounded-md",
    "transition-operational",
    "disabled:pointer-events-none disabled:opacity-50",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-focus",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-gradient-to-r from-accent to-blue-500",
          "text-midnight-deep",
          "shadow-accent",
          "hover-lift",
        ],
        secondary: [
          "border border-accent-border",
          "bg-accent-surface",
          "text-accent-muted",
          "font-semibold",
          "hover:bg-accent/20",
        ],
        destructive: [
          "border border-destructive-border",
          "bg-destructive-surface",
          "text-red-300",
          "font-semibold",
          "hover:bg-destructive/20",
        ],
        ghost: [
          "bg-transparent",
          "text-muted-subtle",
          "font-semibold text-body-sm",
          "hover:text-accent-muted",
        ],
        operational: [
          "border border-glass-border",
          "bg-glass-soft",
          "text-foreground",
          "font-semibold",
          "backdrop-blur-glass",
          "hover:bg-glass-medium",
        ],
        nav: [
          "group w-full justify-between",
          "px-4 py-4",
          "rounded-md",
          "font-semibold text-body",
          "hover:bg-glass-medium",
        ],
      },
      size: {
        sm: "px-4 py-3 text-body-sm",
        md: "px-5 py-5",
        lg: "px-8 py-5",
        icon: "size-icon-button p-0",
        "icon-lg": "size-icon-button-lg p-0",
      },
      fullWidth: {
        true: "w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, fullWidth, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, fullWidth, className }))}
      {...props}
    />
  ),
);

Button.displayName = "Button";

export { Button, buttonVariants };
