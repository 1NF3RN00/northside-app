/**
 * ExecutiveHero — Tier 1 executive overview using ExecutiveCard
 */

import { AtmosphericOrb, Heading, Label, Metric, Surface, Text } from "@/components/ui";
import { ExecutiveCard } from "@/components/cards";
import { cn } from "@/lib/utils";
import { LiveStatusBadge } from "./LiveIndicator";

export interface ExecutiveHeroProps {
  businessName: string;
  readinessScore: number;
  className?: string;
}

export function ExecutiveHero({
  businessName,
  readinessScore,
  className,
}: ExecutiveHeroProps) {
  return (
    <ExecutiveCard className={cn("min-h-[184px]", className)} padding="xl">
      <AtmosphericOrb
        tone="accent"
        blur="sm"
        size="md"
        className="right-0 top-[-120px] opacity-25"
      />

      <div className="relative z-raised flex min-w-0 flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <Label size="lg">Operating System</Label>
            <LiveStatusBadge status="operational" label="Infrastructure Live" />
          </div>

          <Heading
            level="hero"
            as="h1"
            className="max-w-5xl break-words text-3xl sm:text-4xl xl:text-[3.5rem]"
          >
            {businessName}
          </Heading>

          <Text variant="body-lg" className="layout-prose max-w-3xl">
            Executive oversight for communication, automation, memory, and
            operational intelligence across your business infrastructure.
          </Text>
        </div>

        <Surface
          variant="inset"
          radius="lg"
          padding="md"
          className="flex min-h-32 w-full shrink-0 items-center justify-between gap-5 sm:w-80"
        >
          <div className="flex min-h-24 flex-col justify-center">
            <Label tone="muted" size="md" className="leading-relaxed">
              System
              <br />
              Readiness
            </Label>
            <Text variant="caption" className="mt-2 max-w-32">
              Profile configuration completeness
            </Text>
          </div>
          <Metric size="lg" className="block text-right">
            {readinessScore}%
          </Metric>
        </Surface>
      </div>
    </ExecutiveCard>
  );
}
