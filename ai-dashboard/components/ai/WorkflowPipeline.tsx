/**
 * Workflow Pipeline — Operational process steps (non-gimmicky)
 *
 * Purpose: Restrained workflow visualization for tool pages.
 */

import { Card, CardGrid } from "@/components/cards";
import { Label, Text } from "@/components/ui";

export interface WorkflowStep {
  step: number;
  title: string;
  description: string;
}

export interface WorkflowPipelineProps {
  title?: string;
  label?: string;
  steps: WorkflowStep[];
  className?: string;
}

export function WorkflowPipeline({
  title = "Operational Flow",
  label = "Workflow",
  steps,
  className,
}: WorkflowPipelineProps) {
  return (
    <Card variant="structured" radius="card" padding="lg" className={className}>
      <Label tone="muted" size="sm">
        {label}
      </Label>
      <p className="mt-2 text-title font-bold">{title}</p>

      <CardGrid layout="workflows" className="mt-6">
        {steps.map((step) => (
          <Card key={step.step} variant="inset" radius="md" padding="md">
            <span className="flex size-8 items-center justify-center rounded-md border border-accent-border bg-accent-surface text-body-sm font-bold text-accent-muted">
              {step.step}
            </span>
            <p className="mt-4 text-body font-semibold">{step.title}</p>
            <Text variant="caption" className="mt-2 leading-relaxed">
              {step.description}
            </Text>
          </Card>
        ))}
      </CardGrid>
    </Card>
  );
}
