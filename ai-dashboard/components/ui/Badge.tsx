/**
 * Badge — Status and classification indicator
 *
 * Purpose: Unified badge system for sentiment, urgency, status, tags.
 * Related: SentimentBadge, UrgencyBadge (domain consumers)
 */

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  [
    "inline-flex items-center",
    "rounded-full",
    "border",
    "px-3 py-1",
    "text-caption font-medium capitalize",
  ],
  {
    variants: {
      variant: {
        default: "bg-glass-strong text-foreground border-glass-border",
        accent: "bg-accent-surface text-accent-muted border-accent-border",
        success: "bg-success-surface text-green-300 border-green-500/30",
        warning: "bg-warning-surface text-yellow-300 border-yellow-500/30",
        destructive: "bg-destructive-surface text-red-300 border-destructive-border",
        positive: "bg-success-surface text-green-300 border-green-500/30",
        negative: "bg-destructive-surface text-red-300 border-destructive-border",
        mixed: "bg-warning-surface text-yellow-300 border-yellow-500/30",
        low: "bg-accent-surface text-accent-muted border-accent-border",
        medium: "bg-warning-surface text-yellow-300 border-yellow-500/30",
        high: "bg-destructive-surface text-red-300 border-destructive-border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(badgeVariants({ variant, className }))}
      {...props}
    />
  ),
);

Badge.displayName = "Badge";

export { Badge, badgeVariants };
