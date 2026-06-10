/**
 * NumberInput — Operational numeric input primitive
 *
 * Purpose: Controlled number entry with operational styling.
 * Related: Input, FormField
 */

import { forwardRef, type InputHTMLAttributes } from "react";

import { fieldVariants } from "@/lib/forms/fieldVariants";
import { cn } from "@/lib/utils";

export interface NumberInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  variant?: "default" | "operational" | "ghost" | "inset";
  inputSize?: "md" | "sm" | "lg";
  state?: "default" | "error" | "success";
}

const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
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
    <input
      ref={ref}
      type="number"
      inputMode="decimal"
      className={cn(
        fieldVariants({ variant, inputSize, state }),
        "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
        className,
      )}
      {...props}
    />
  ),
);

NumberInput.displayName = "NumberInput";

export { NumberInput };
