/**
 * AtmosphericOrb — Background depth and immersion layer
 *
 * Purpose: Subtle atmospheric blur orbs for executive environment.
 * Related: docs/UI/Philosophy/EXECUTIVE-ATMOSPHERE.md
 */

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

const orbVariants = cva("absolute rounded-full pointer-events-none", {
  variants: {
    tone: {
      accent: "bg-accent/10",
      blue: "bg-blue-500/10",
    },
    blur: {
      sm: "blur-atmospheric-sm",
      md: "blur-atmospheric",
      lg: "blur-atmospheric-lg",
      xl: "blur-atmospheric-xl",
    },
    size: {
      md: "h-[500px] w-[500px]",
      lg: "h-[700px] w-[700px]",
    },
  },
  defaultVariants: {
    tone: "accent",
    blur: "lg",
    size: "lg",
  },
});

export interface AtmosphericOrbProps
  extends Omit<HTMLAttributes<HTMLDivElement>, "color">,
    VariantProps<typeof orbVariants> {}

const AtmosphericOrb = forwardRef<HTMLDivElement, AtmosphericOrbProps>(
  ({ className, tone, blur, size, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(orbVariants({ tone, blur, size, className }))}
      aria-hidden="true"
      {...props}
    />
  ),
);

AtmosphericOrb.displayName = "AtmosphericOrb";

export { AtmosphericOrb, orbVariants };
