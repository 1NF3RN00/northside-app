/**
 * ExecutiveCard — Tier 1 executive overview surface
 *
 * Purpose: Hero-level and executive-tier panels with maximum depth.
 */

import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface ExecutiveCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: "md" | "lg" | "xl";
}

export function ExecutiveCard({
  children,
  className,
  padding = "lg",
}: ExecutiveCardProps) {
  return (
    <Card
      variant="executive"
      radius="panel"
      padding={padding}
      className={cn("relative overflow-hidden", className)}
    >
      {children}
    </Card>
  );
}

/**
 * GlassCard — Restrained glass container
 */
export function GlassCard({
  children,
  className,
  padding = "md",
  interactive,
}: {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg" | "xl";
  interactive?: "none" | "hover";
}) {
  return (
    <Card
      variant="glass"
      radius="card"
      padding={padding}
      interactive={interactive ?? "none"}
      className={className}
    >
      {children}
    </Card>
  );
}

/**
 * StructuredCard — Grounded architectural surface
 */
export function StructuredCard({
  children,
  className,
  padding = "md",
}: {
  children: React.ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}) {
  return (
    <Card
      variant="structured"
      radius="panel"
      padding={padding}
      className={className}
    >
      {children}
    </Card>
  );
}
