/**
 * Embedded AI Controls — Workflow-integrated toggles
 *
 * Purpose: Tool configuration that feels like infrastructure, not startup toggles.
 */

"use client";

import { Card } from "@/components/cards";
import { Label, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface EmbeddedControl {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
  onToggle: () => void;
}

export interface EmbeddedAIControlsProps {
  title?: string;
  description?: string;
  controls: EmbeddedControl[];
  className?: string;
}

export function EmbeddedAIControls({
  title = "Operational Controls",
  description,
  controls,
  className,
}: EmbeddedAIControlsProps) {
  return (
    <Card variant="structured" radius="card" padding="lg" className={className}>
      <div>
        <Label tone="muted" size="sm">
          {title}
        </Label>
        {description && (
          <Text variant="body" className="mt-2">
            {description}
          </Text>
        )}
      </div>

      <div className="mt-6 space-y-3">
        {controls.map((control) => (
          <Card
            key={control.id}
            variant="inset"
            radius="md"
            padding="md"
            className="flex items-center justify-between gap-4"
          >
            <div>
              <p className="text-body-sm font-semibold">{control.label}</p>
              <Text variant="caption" className="mt-1">
                {control.description}
              </Text>
            </div>

            <button
              type="button"
              role="switch"
              aria-checked={control.enabled}
              aria-label={control.label}
              onClick={control.onToggle}
              className={cn(
                "relative h-7 w-14 shrink-0 rounded-full transition-operational",
                control.enabled ? "bg-accent" : "bg-graphite",
              )}
            >
              <span
                className={cn(
                  "absolute top-1 size-5 rounded-full transition-operational",
                  control.enabled
                    ? "left-8 bg-midnight-deep"
                    : "left-1 bg-foreground",
                )}
              />
            </button>
          </Card>
        ))}
      </div>
    </Card>
  );
}
