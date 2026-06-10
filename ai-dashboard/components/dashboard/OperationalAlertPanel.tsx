/**
 * OperationalAlertPanel — Actionable alerts using unified AlertPanel
 */

"use client";

import Link from "next/link";

import { AlertPanel } from "@/components/cards";
import { Button, Text } from "@/components/ui";
import type { OperationalAlert } from "@/lib/dashboard/types";
import { ExecutivePanel } from "./ExecutivePanel";

export interface OperationalAlertPanelProps {
  alerts: OperationalAlert[];
  className?: string;
}

export function OperationalAlertPanel({
  alerts,
  className,
}: OperationalAlertPanelProps) {
  if (alerts.length === 0) {
    return (
      <ExecutivePanel
        label="Operational Alerts"
        title="All Systems Clear"
        className={className}
      >
        <Text variant="body">
          No outstanding configuration gaps or priority alerts. Infrastructure
          operating within expected parameters.
        </Text>
      </ExecutivePanel>
    );
  }

  return (
    <ExecutivePanel
      label="Operational Alerts"
      title="Requires Attention"
      className={className}
    >
      <div className="space-y-3">
        {alerts.map((alert) => (
          <AlertPanel
            key={alert.id}
            severity={alert.severity === "warning" ? "warning" : "info"}
            message={alert.message}
          >
            {alert.route && alert.actionLabel && (
              <Link href={alert.route}>
                <Button variant="ghost" size="sm" className="px-0">
                  {alert.actionLabel} →
                </Button>
              </Link>
            )}
          </AlertPanel>
        ))}
      </div>
    </ExecutivePanel>
  );
}
