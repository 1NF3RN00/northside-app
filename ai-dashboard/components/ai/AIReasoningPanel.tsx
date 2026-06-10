/**
 * AI Reasoning Panel — Restrained analysis visibility
 *
 * Purpose: Surface operational intelligence without chain-of-thought theatrics.
 * Related: docs/UI/Implementation/AI-ARCHITECTURE.md
 */

"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";

import { Card } from "@/components/cards";
import { Label, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface ReasoningSignal {
  label: string;
  value: string;
  tier?: "primary" | "secondary" | "passive";
}

export interface AIReasoningPanelProps {
  summary: string;
  signals?: ReasoningSignal[];
  defaultOpen?: boolean;
  className?: string;
}

export function AIReasoningPanel({
  summary,
  signals = [],
  defaultOpen = false,
  className,
}: AIReasoningPanelProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Card variant="inset" radius="md" padding="none" className={className}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left transition-operational hover:bg-glass-subtle"
      >
        <div>
          <Label tone="muted" size="sm">
            Analysis
          </Label>
          <Text variant="body" className="mt-1 text-foreground">
            {summary}
          </Text>
        </div>
        <ChevronDown
          size={16}
          className={cn(
            "shrink-0 text-muted-subtle transition-operational",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {open && signals.length > 0 && (
        <div className="border-t border-glass-border px-4 py-3 space-y-2">
          {signals.map((signal) => (
            <div
              key={signal.label}
              className={cn(
                "flex items-center justify-between gap-4 text-body-sm",
                signal.tier === "passive" && "opacity-70",
              )}
            >
              <span className="text-muted-subtle">{signal.label}</span>
              <span className="font-medium capitalize">{signal.value}</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
