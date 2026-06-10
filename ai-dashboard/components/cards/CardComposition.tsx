/**
 * Card Composition — Slot components for unified card architecture
 */

import type { LucideIcon } from "lucide-react";

import { TrendIndicator } from "@/components/analytics";
import { Heading, Label, Metric, Text } from "@/components/ui";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/Card";

/* ─── CardHeader ───────────────────────────────────────────────────────── */

export interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-4",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ─── CardTitle ────────────────────────────────────────────────────────── */

export interface CardTitleProps {
  label?: string;
  title: string;
  description?: string;
  className?: string;
}

export function CardTitle({
  label,
  title,
  description,
  className,
}: CardTitleProps) {
  return (
    <div className={cn("space-y-1", className)}>
      {label && <Label tone="muted" size="sm">{label}</Label>}
      <Heading level="title" as="h3" className="text-body font-bold">{title}</Heading>
      {description && <Text variant="body">{description}</Text>}
    </div>
  );
}

/* ─── CardContent ──────────────────────────────────────────────────────── */

export interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return <div className={cn("flex-1", className)}>{children}</div>;
}

/* ─── CardFooter ───────────────────────────────────────────────────────── */

export interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

export function CardFooter({ children, className }: CardFooterProps) {
  return (
    <div
      className={cn(
        "border-t border-glass-border pt-3 mt-2",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* ─── CardIcon ─────────────────────────────────────────────────────────── */

export interface CardIconProps {
  icon: LucideIcon;
  className?: string;
  tone?: "default" | "accent" | "success" | "warning" | "destructive";
}

const iconTones = {
  default: "bg-glass-subtle border-glass-border text-muted",
  accent: "bg-accent-surface border-accent-border text-accent-muted",
  success: "bg-success-surface border-green-500/30 text-green-300",
  warning: "bg-warning-surface border-yellow-500/30 text-yellow-300",
  destructive: "bg-destructive-surface border-destructive-border text-red-300",
};

export function CardIcon({
  icon: Icon,
  className,
  tone = "default",
}: CardIconProps) {
  return (
    <div
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-md border",
        iconTones[tone],
        className,
      )}
    >
      <Icon size={16} aria-hidden="true" />
    </div>
  );
}

/* ─── CardMetric ───────────────────────────────────────────────────────── */

export interface CardMetricProps {
  label: string;
  value: string | number;
  icon?: LucideIcon;
  iconTone?: CardIconProps["tone"];
  trend?: {
    direction: "up" | "down" | "neutral";
    label: string;
  };
  className?: string;
  headerExtra?: React.ReactNode;
}

export function CardMetric({
  label,
  value,
  icon,
  iconTone = "accent",
  trend,
  className,
  headerExtra,
}: CardMetricProps) {
  return (
    <Card
      variant="metric"
      radius="panel"
      padding="md"
      className={cn("flex flex-col gap-3", className)}
    >
      <CardHeader>
        <Label tone="muted" size="sm">{label}</Label>
        <div className="flex items-center gap-2">
          {headerExtra}
          {icon && <CardIcon icon={icon} tone={iconTone} />}
        </div>
      </CardHeader>
      <Metric size="md">{value}</Metric>
      {trend && <TrendIndicator trend={trend} />}
    </Card>
  );
}

/* ─── CardGrid ─────────────────────────────────────────────────────────── */

import { cva, type VariantProps } from "class-variance-authority";
import { forwardRef, type HTMLAttributes } from "react";

const cardGridVariants = cva("grid", {
  variants: {
    layout: {
      metrics: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-card-gap",
      analytics: "grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-card-gap",
      operational: "grid-cols-1 lg:grid-cols-2 gap-card-gap-lg",
      workflows: "grid-cols-1 md:grid-cols-3 gap-card-gap",
      stack: "grid-cols-1 gap-card-gap-lg",
    },
  },
  defaultVariants: {
    layout: "stack",
  },
});

export interface CardGridProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardGridVariants> {}

export const CardGrid = forwardRef<HTMLDivElement, CardGridProps>(
  ({ className, layout, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(cardGridVariants({ layout, className }))}
      {...props}
    />
  ),
);

CardGrid.displayName = "CardGrid";

export { cardGridVariants };
