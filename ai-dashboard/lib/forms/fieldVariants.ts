/**
 * Field Variants — Shared CVA for all form control surfaces
 *
 * Purpose: Single source of truth for input, textarea, dropdown trigger styling.
 * Related: docs/UI/Implementation/FORM-ARCHITECTURE.md
 */

import { cva } from "class-variance-authority";

export const fieldVariants = cva(
  [
    "w-full",
    "rounded-md",
    "border",
    "bg-overlay-dark",
    "text-foreground",
    "outline-none",
    "transition-operational",
    "placeholder:text-muted-subtle",
    "disabled:pointer-events-none disabled:opacity-50",
    "focus-visible:border-accent-focus focus-visible:ring-1 focus-visible:ring-accent-focus/30",
  ],
  {
    variants: {
      variant: {
        default: "border-glass-border",
        operational: [
          "border-glass-border",
          "bg-glass-soft",
          "backdrop-blur-glass-sm",
          "hover:border-accent-border/50",
        ],
        ghost: [
          "border-transparent",
          "bg-transparent",
          "hover:bg-glass-subtle",
        ],
        inset: [
          "border-glass-border/50",
          "bg-overlay-darker",
        ],
      },
      inputSize: {
        md: "px-5 py-5 text-body-lg",
        sm: "px-4 py-3 text-body-sm",
        lg: "px-6 py-5 text-body-lg",
      },
      state: {
        default: "",
        error: "border-destructive-border focus-visible:border-destructive focus-visible:ring-destructive/30",
        success: "border-success/40 focus-visible:border-success focus-visible:ring-success/30",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "md",
      state: "default",
    },
  },
);
