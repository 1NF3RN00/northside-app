/**
 * Typography — Unified text hierarchy system
 *
 * Purpose: Executive-grade typography primitives.
 * Components: Heading, Text, Label, Metric, NavLabel
 * Related: docs/UI/Implementation/PRIMITIVES-REFERENCE.md
 */

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

/* ─── Heading ──────────────────────────────────────────────────────────── */

const headingVariants = cva("text-foreground", {
  variants: {
    level: {
      display: "text-display",
      hero: "text-hero",
      title: "text-title",
      subtitle: "text-body-lg font-bold",
    },
    as: {
      h1: "",
      h2: "",
      h3: "",
      h4: "",
      p: "",
    },
  },
  defaultVariants: {
    level: "title",
  },
});

export interface HeadingProps
  extends HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: "h1" | "h2" | "h3" | "h4" | "p";
}

const Heading = forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, level, as: Tag = "h2", ...props }, ref) => (
    <Tag
      ref={ref as React.Ref<HTMLHeadingElement>}
      className={cn(headingVariants({ level, className }))}
      {...props}
    />
  ),
);

Heading.displayName = "Heading";

/* ─── Text ─────────────────────────────────────────────────────────────── */

const textVariants = cva("", {
  variants: {
    variant: {
      body: "text-body text-muted",
      "body-lg": "text-body-lg text-muted",
      caption: "text-caption text-muted-subtle",
      muted: "text-body-sm text-muted-subtle",
      accent: "text-body text-accent-muted",
    },
  },
  defaultVariants: {
    variant: "body",
  },
});

export interface TextProps
  extends HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof textVariants> {
  as?: "p" | "span" | "div";
}

const Text = forwardRef<HTMLParagraphElement, TextProps>(
  ({ className, variant, as: Tag = "p", ...props }, ref) => (
    <Tag
      ref={ref as React.Ref<HTMLParagraphElement>}
      className={cn(textVariants({ variant, className }))}
      {...props}
    />
  ),
);

Text.displayName = "Text";

/* ─── Label ────────────────────────────────────────────────────────────── */

const labelVariants = cva("uppercase font-bold text-accent-muted", {
  variants: {
    size: {
      sm: "text-caption tracking-label-tight",
      md: "text-caption tracking-label",
      lg: "text-body-sm tracking-label-wide",
    },
    tone: {
      accent: "text-accent-muted",
      muted: "text-muted-subtle font-semibold",
    },
  },
  defaultVariants: {
    size: "md",
    tone: "accent",
  },
});

export interface LabelProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof labelVariants> {}

const Label = forwardRef<HTMLSpanElement, LabelProps>(
  ({ className, size, tone, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(labelVariants({ size, tone, className }))}
      {...props}
    />
  ),
);

Label.displayName = "Label";

/* ─── Metric ───────────────────────────────────────────────────────────── */

const metricVariants = cva("text-foreground tabular-nums", {
  variants: {
    size: {
      sm: "text-metric",
      md: "text-metric-lg",
      lg: "text-metric-xl",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export interface MetricProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof metricVariants> {}

const Metric = forwardRef<HTMLSpanElement, MetricProps>(
  ({ className, size, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(metricVariants({ size, className }))}
      {...props}
    />
  ),
);

Metric.displayName = "Metric";

/* ─── NavLabel ─────────────────────────────────────────────────────────── */

export interface NavLabelProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
}

const NavLabel = forwardRef<HTMLDivElement, NavLabelProps>(
  ({ className, title, subtitle, ...props }, ref) => (
    <div ref={ref} className={cn("text-left", className)} {...props}>
      <p className="font-semibold text-body">{title}</p>
      {subtitle && (
        <p className="text-caption text-muted-quiet">{subtitle}</p>
      )}
    </div>
  ),
);

NavLabel.displayName = "NavLabel";

export {
  Heading,
  headingVariants,
  Text,
  textVariants,
  Label,
  labelVariants,
  Metric,
  metricVariants,
  NavLabel,
};
