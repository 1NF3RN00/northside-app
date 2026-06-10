/**
 * StepWizard — Guided multi-step workflow container
 *
 * Purpose: Immersive configuration with step transitions.
 */

"use client";

import { type ReactNode } from "react";

import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";
import { StepIndicator, type StepIndicatorItem } from "./StepIndicator";

export interface StepWizardProps {
  steps: StepIndicatorItem[];
  currentStep: number;
  onStepChange: (step: number) => void;
  children: ReactNode;
  onComplete?: () => void;
  completeLabel?: string;
  isCompleting?: boolean;
  className?: string;
}

export function StepWizard({
  steps,
  currentStep,
  onStepChange,
  children,
  onComplete,
  completeLabel = "Complete",
  isCompleting = false,
  className,
}: StepWizardProps) {
  const isFirst = currentStep === 0;
  const isLast = currentStep === steps.length - 1;

  return (
    <div className={cn("space-y-form-section", className)}>
      <StepIndicator steps={steps} currentStep={currentStep} />

      <div
        key={currentStep}
        className="form-step-enter space-y-form-gap-lg"
      >
        {children}
      </div>

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between pt-4 border-t border-glass-border">
        <Button
          variant="ghost"
          onClick={() => onStepChange(currentStep - 1)}
          disabled={isFirst}
        >
          Previous
        </Button>

        {isLast ? (
          <Button onClick={onComplete} disabled={isCompleting}>
            {isCompleting ? "Processing..." : completeLabel}
          </Button>
        ) : (
          <Button onClick={() => onStepChange(currentStep + 1)}>
            Continue
          </Button>
        )}
      </div>
    </div>
  );
}
