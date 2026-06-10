/**
 * TouchSurface — Tactile touch interaction wrapper
 *
 * Purpose: Weighty, precise touch feedback for mobile operational controls.
 * Rules: 44px minimum target, press scale, no hover-only affordances.
 */

"use client";

import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export interface TouchSurfaceProps extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "button";
  disabled?: boolean;
}

export const TouchSurface = forwardRef<HTMLDivElement, TouchSurfaceProps>(
  ({ className, as = "div", disabled, children, ...props }, ref) => {
    const classes = cn(
      "touch-manipulation select-none",
      "transition-touch",
      !disabled && "active:scale-[0.98] active:opacity-90",
      disabled && "opacity-50 pointer-events-none",
      className,
    );

    if (as === "button") {
      return (
        <button
          ref={ref as React.Ref<HTMLButtonElement>}
          type="button"
          disabled={disabled}
          className={classes}
          {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
        >
          {children}
        </button>
      );
    }

    return (
      <div ref={ref} className={classes} {...props}>
        {children}
      </div>
    );
  },
);

TouchSurface.displayName = "TouchSurface";

/** Minimum touch target utility class */
export const touchTargetClassName = "min-h-touch min-w-touch";
