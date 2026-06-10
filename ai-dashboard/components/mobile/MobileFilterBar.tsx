/**
 * MobileFilterBar — Touch-friendly segmented filter control
 *
 * Purpose: Operational timeframe/filter selection without startup pill buttons.
 */

"use client";

import { cn } from "@/lib/utils";
import type { MobileFilterOption } from "@/lib/mobile";

export interface MobileFilterBarProps {
  options: MobileFilterOption[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
  ariaLabel?: string;
}

export function MobileFilterBar({
  options,
  value,
  onChange,
  className,
  ariaLabel = "Filter options",
}: MobileFilterBarProps) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "flex gap-1 overflow-x-auto rounded-md border border-glass-border",
        "bg-glass-subtle p-1 scrollbar-none",
        className,
      )}
    >
      {options.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "flex-1 min-w-[4.5rem] min-h-touch px-4 py-2",
              "rounded-sm text-body-sm font-semibold capitalize",
              "touch-manipulation transition-touch",
              "active:scale-[0.98]",
              active
                ? "bg-accent-surface text-accent-muted border border-accent-border"
                : "text-muted-subtle hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
