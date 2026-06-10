/**
 * AIPanel — AI system operational surface
 *
 * Purpose: Restrained AI workspace panels — embedded, operational, not hype-driven.
 * Materiality: Accent atmosphere without dominating the interface.
 */

import { Card, Label, Text } from "@/components/ui";
import { cn } from "@/lib/utils";
import { CardContent, CardFooter, CardHeader, CardTitle } from "./CardComposition";

export interface AIPanelProps {
  label?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg" | "xl";
}

export function AIPanel({
  label = "Intelligence Layer",
  title,
  description,
  children,
  footer,
  className,
  padding = "lg",
}: AIPanelProps) {
  return (
    <Card variant="ai" radius="card" padding={padding} className={className}>
      <CardHeader className="mb-6">
        <div>
          <Label tone="accent" size="sm">{label}</Label>
          <CardTitle title={title} description={description} className="mt-2" />
        </div>
      </CardHeader>
      <CardContent>{children}</CardContent>
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  );
}

/**
 * AIInset — Nested content block within AI panels
 */
export function AIInset({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Card variant="inset" radius="md" padding="md" className={className}>
      {children}
    </Card>
  );
}
