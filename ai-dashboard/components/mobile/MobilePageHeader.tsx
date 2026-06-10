/**
 * MobilePageHeader — Responsive operational page header
 *
 * Purpose: Executive-grade page identity that scales from mobile to desktop.
 * Mobile: compact label + title. Desktop: full hero scale.
 */

import { Heading, Label, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface MobilePageHeaderProps {
  label: string;
  title: string;
  description?: string;
  className?: string;
}

export function MobilePageHeader({
  label,
  title,
  description,
  className,
}: MobilePageHeaderProps) {
  return (
    <header className={cn("space-y-4", className)}>
      <Label tone="accent" size="sm">
        {label}
      </Label>
      <Heading
        level="hero"
        as="h1"
        className="text-3xl leading-tight tracking-tight sm:text-4xl md:text-hero"
      >
        {title}
      </Heading>
      {description && (
        <Text variant="body-lg" className="layout-prose text-muted">
          {description}
        </Text>
      )}
    </header>
  );
}
