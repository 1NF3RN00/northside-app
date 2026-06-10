/**
 * AnalyticsPanel — Chart and intelligence container
 *
 * Purpose: Unified surface for operational analytics sections.
 * Composes Card analytics variant with header slots.
 */

import { Card, Label, Text } from "@/components/ui";
import { LiveIndicator } from "@/components/dashboard/LiveIndicator";
import type { SystemStatus } from "@/lib/dashboard/types";
import { cn } from "@/lib/utils";
import { CardContent, CardHeader } from "@/components/cards";

export interface AnalyticsPanelProps {
  label?: string;
  title: string;
  description?: string;
  status?: SystemStatus;
  children: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
}

export function AnalyticsPanel({
  label,
  title,
  description,
  status,
  children,
  className,
  footer,
}: AnalyticsPanelProps) {
  return (
    <Card variant="analytics" padding="md" className={cn("flex flex-col", className)}>
      <CardHeader>
        <div className="space-y-1">
          {label && (
            <Label tone="muted" size="sm">
              {label}
            </Label>
          )}
          <Text variant="body" className="font-semibold text-foreground">
            {title}
          </Text>
          {description && (
            <Text variant="caption">{description}</Text>
          )}
        </div>
        {status && (
          <LiveIndicator status={status} label={title} />
        )}
      </CardHeader>

      <CardContent className="mt-6">{children}</CardContent>

      {footer && (
        <div className="mt-6 border-t border-glass-border pt-4">{footer}</div>
      )}
    </Card>
  );
}
