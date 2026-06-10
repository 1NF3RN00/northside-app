/**
 * Textarea — Multi-line operational input primitive
 *
 * Purpose: Long-form operational inputs (brain, configuration, notes).
 * Related: Input, FormField
 */

import { forwardRef, type TextareaHTMLAttributes } from "react";

import { fieldVariants } from "@/lib/forms/fieldVariants";
import { cn } from "@/lib/utils";

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: "default" | "operational" | "ghost" | "inset";
  inputSize?: "md" | "sm" | "lg";
  state?: "default" | "error" | "success";
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      variant = "default",
      inputSize = "md",
      state = "default",
      ...props
    },
    ref,
  ) => (
    <textarea
      ref={ref}
      className={cn(
        fieldVariants({ variant, inputSize, state }),
        "min-h-[120px] resize-y text-body",
        className,
      )}
      {...props}
    />
  ),
);

Textarea.displayName = "Textarea";

export { Textarea };
