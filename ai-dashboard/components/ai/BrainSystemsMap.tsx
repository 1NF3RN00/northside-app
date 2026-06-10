/**
 * Brain Systems Map — Connected operational integrations
 *
 * Purpose: Visibility into which systems consume brain memory.
 */

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Card } from "@/components/cards";
import { Label, Text } from "@/components/ui";
import type { ConnectedSystem } from "@/lib/ai/brainUtils";
import { cn } from "@/lib/utils";

export interface BrainSystemsMapProps {
  systems: ConnectedSystem[];
  className?: string;
}

const statusStyles = {
  active: "text-success border-success/30 bg-success-surface",
  configured: "text-accent-muted border-accent-border bg-accent-surface",
  pending: "text-muted-subtle border-glass-border bg-glass-subtle",
};

export function BrainSystemsMap({ systems, className }: BrainSystemsMapProps) {
  return (
    <Card variant="structured" radius="card" padding="lg" className={className}>
      <Label tone="muted" size="sm">
        System Integration
      </Label>
      <Text variant="body" className="mt-2">
        Operational tools that consume business memory from this workspace.
      </Text>

      <ul className="mt-6 space-y-2">
        {systems.map((system) => (
          <li key={system.id}>
            <Link
              href={system.route}
              className="flex items-center justify-between gap-4 rounded-md border border-glass-border bg-glass-subtle px-4 py-3 transition-operational hover:border-accent-border hover:bg-glass-medium group"
            >
              <div className="min-w-0">
                <p className="text-body-sm font-semibold">{system.name}</p>
                <Text variant="caption" className="mt-0.5 truncate">
                  {system.description}
                </Text>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 text-caption font-medium capitalize",
                    statusStyles[system.status],
                  )}
                >
                  {system.status}
                </span>
                <ArrowRight
                  size={14}
                  className="text-muted-quiet group-hover:text-accent-muted transition-fast"
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}
