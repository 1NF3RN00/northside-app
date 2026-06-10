/**
 * Brain Overview — Intelligence core header with operational depth
 *
 * Purpose: Expansive brain visibility without AI hype dominance.
 */

import {
  Brain,
  CalendarClock,
  Database,
  Network,
} from "lucide-react";

import { AIInset } from "@/components/cards";
import { ExecutiveCard } from "@/components/cards";
import { AIStatusIndicator } from "@/components/ai/AIStatusIndicator";
import { Heading, Label, Metric, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface BrainOverviewProps {
  businessName: string;
  lastUpdated: string;
  completeness: number;
  configuredFields: number;
  totalFields: number;
  connectedSystems: number;
  className?: string;
}

export function BrainOverview({
  businessName,
  lastUpdated,
  completeness,
  configuredFields,
  totalFields,
  connectedSystems,
  className,
}: BrainOverviewProps) {
  return (
    <ExecutiveCard padding="lg" className={className}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <Label>Operational Memory</Label>
            <AIStatusIndicator status="operational" />
          </div>

          <Heading
            level="hero"
            as="h1"
            className="mt-3 flex items-center gap-3"
          >
            <Brain size={36} className="text-accent-muted shrink-0" />
            {businessName}
          </Heading>

          <Text variant="body-lg" className="mt-4 max-w-3xl">
            Business intelligence infrastructure powering chatbot, reviews,
            communications, and operational automations across your workspace.
          </Text>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:min-w-[240px]">
          <AIInset>
            <div className="flex items-center gap-2 text-accent-muted font-semibold text-body-sm">
              <Database size={16} />
              Memory Coverage
            </div>
            <Metric size="sm" className="mt-4 block">
              {completeness}%
            </Metric>
            <Text variant="caption" className="mt-1">
              {configuredFields} of {totalFields} fields configured
            </Text>
          </AIInset>

          <AIInset>
            <div className="flex items-center gap-2 text-accent-muted font-semibold text-body-sm">
              <Network size={16} />
              Connected Systems
            </div>
            <Metric size="sm" className="mt-4 block">
              {connectedSystems}
            </Metric>
            <Text variant="caption" className="mt-1">
              Active operational integrations
            </Text>
          </AIInset>
        </div>
      </div>

      <div className={cn("mt-6 flex items-center gap-2 text-muted-subtle text-body-sm")}>
        <CalendarClock size={16} />
        <span>Last updated: {lastUpdated}</span>
      </div>
    </ExecutiveCard>
  );
}
