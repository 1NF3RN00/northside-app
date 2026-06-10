/**
 * AlertPanel — Operational alert card surface
 *
 * Purpose: Actionable alerts with severity-driven materiality.
 * Hierarchy: Tier 2 attention surfaces.
 */

import type { LucideIcon } from "lucide-react";

import { Card, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export type AlertSeverity = "info" | "warning" | "destructive" | "success";

const severityStyles: Record<AlertSeverity, string> = {
  info: "border-accent-border bg-accent-surface",
  warning: "border-yellow-500/30 bg-warning-surface",
  destructive: "border-destructive-border bg-destructive-surface",
  success: "border-green-500/30 bg-success-surface",
};

const severityText: Record<AlertSeverity, string> = {
  info: "text-accent-muted",
  warning: "text-yellow-200",
  destructive: "text-red-300",
  success: "text-green-300",
};

export interface AlertPanelProps {
  severity?: AlertSeverity;
  title?: string;
  message: string;
  icon?: LucideIcon;
  className?: string;
  children?: React.ReactNode;
}

export function AlertPanel({
  severity = "info",
  title,
  message,
  icon: Icon,
  className,
  children,
}: AlertPanelProps) {
  return (
    <Card
      variant="structured"
      radius="md"
      padding="md"
      className={cn(severityStyles[severity], className)}
    >
      <div className="flex items-start gap-3">
        {Icon && (
          <Icon
            size={18}
            className={cn("mt-0.5 shrink-0", severityText[severity])}
            aria-hidden="true"
          />
        )}
        <div className="min-w-0 flex-1">
          {title && (
            <p className={cn("font-semibold text-body", severityText[severity])}>
              {title}
            </p>
          )}
          <Text
            variant="body"
            className={cn(title && "mt-1", severityText[severity])}
          >
            {message}
          </Text>
          {children && <div className="mt-3">{children}</div>}
        </div>
      </div>
    </Card>
  );
}
