/**
 * StepIndicator — Multi-step workflow progression
 *
 * Purpose: Visual progression for guided configuration experiences.
 */

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

export interface StepIndicatorItem {
  id: string;
  label: string;
  description?: string;
}

export interface StepIndicatorProps {
  steps: StepIndicatorItem[];
  currentStep: number;
  className?: string;
}

export function StepIndicator({
  steps,
  currentStep,
  className,
}: StepIndicatorProps) {
  return (
    <ol
      className={cn("flex flex-col sm:flex-row gap-4 sm:gap-0", className)}
      aria-label="Progress"
    >
      {steps.map((step, index) => {
        const isComplete = index < currentStep;
        const isCurrent = index === currentStep;
        const isUpcoming = index > currentStep;

        return (
          <li
            key={step.id}
            className={cn(
              "flex flex-1 items-start gap-3 sm:flex-col sm:items-stretch",
              index < steps.length - 1 && "sm:pr-4",
            )}
            aria-current={isCurrent ? "step" : undefined}
          >
            <div className="flex items-center gap-3 sm:mb-3">
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border text-body-sm font-bold transition-operational",
                  isComplete &&
                    "border-accent-border bg-accent-surface text-accent-muted",
                  isCurrent &&
                    "border-accent bg-accent-surface text-accent-muted shadow-accent-soft",
                  isUpcoming &&
                    "border-glass-border bg-glass-subtle text-muted-subtle",
                )}
              >
                {isComplete ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  index + 1
                )}
              </span>
              {index < steps.length - 1 && (
                <span
                  className={cn(
                    "hidden sm:block h-px flex-1 mt-4 transition-operational",
                    isComplete ? "bg-accent-border" : "bg-glass-border",
                  )}
                  aria-hidden="true"
                />
              )}
            </div>
            <div>
              <p
                className={cn(
                  "text-body-sm font-semibold",
                  isCurrent ? "text-foreground" : "text-muted-subtle",
                )}
              >
                {step.label}
              </p>
              {step.description && (
                <p className="text-caption text-muted-quiet mt-0.5">
                  {step.description}
                </p>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
