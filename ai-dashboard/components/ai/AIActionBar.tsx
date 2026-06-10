/**
 * AI Action Bar — Embedded operational actions
 *
 * Purpose: Contextual AI controls integrated into workflows, not floating gimmicks.
 */

import { type ReactNode } from "react";

import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface AIAction {
  id: string;
  label: string;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "destructive";
  onClick: () => void;
  disabled?: boolean;
}

export interface AIActionBarProps {
  actions: AIAction[];
  className?: string;
}

export function AIActionBar({ actions, className }: AIActionBarProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 border-t border-glass-border pt-4",
        className,
      )}
      role="toolbar"
      aria-label="Operational actions"
    >
      {actions.map((action) => (
        <Button
          key={action.id}
          variant={action.variant ?? "secondary"}
          size="sm"
          onClick={action.onClick}
          disabled={action.disabled}
        >
          {action.icon}
          {action.label}
        </Button>
      ))}
    </div>
  );
}
