/**
 * Input — Operational form input primitive
 *
 * Purpose: Unified text input styling. Never feels native/default.
 * Related: Textarea, Dropdown, FormField
 */

import { type VariantProps } from "class-variance-authority";
import { forwardRef, type InputHTMLAttributes } from "react";

import { fieldVariants } from "@/lib/forms/fieldVariants";
import { cn } from "@/lib/utils";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof fieldVariants> {}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant,
      inputSize,
      state,
      type = "text",
      ...props
    },
    ref,
  ) => (
    <input
      ref={ref}
      type={type}
      className={cn(fieldVariants({ variant, inputSize, state, className }))}
      {...props}
    />
  ),
);

Input.displayName = "Input";

export { Input, fieldVariants as inputVariants };
