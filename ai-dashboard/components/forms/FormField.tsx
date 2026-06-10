/**
 * FormField — Operational field wrapper with hierarchy
 *
 * Purpose: Label, hint, error, and control composition for all form inputs.
 * Related: docs/UI/Implementation/FORM-ARCHITECTURE.md
 */

import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface FormFieldProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  required?: boolean;
  tier?: "primary" | "secondary" | "passive";
  children: ReactNode;
}

const tierStyles = {
  primary: "",
  secondary: "opacity-95",
  passive: "opacity-80",
};

const FormField = forwardRef<HTMLDivElement, FormFieldProps>(
  (
    {
      label,
      htmlFor,
      hint,
      error,
      required,
      tier = "primary",
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <div
      ref={ref}
      className={cn("space-y-form-field", tierStyles[tier], className)}
      {...props}
    >
      {label && (
        <label
          htmlFor={htmlFor}
          className={cn(
            "block text-caption tracking-label-tight uppercase font-semibold",
            error ? "text-destructive" : "text-muted-subtle",
          )}
        >
          {label}
          {required && (
            <span className="text-destructive ml-1" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {hint && !error && (
        <Text variant="caption" className="text-muted-quiet">
          {hint}
        </Text>
      )}
      {error && (
        <Text variant="caption" className="text-destructive" role="alert">
          {error}
        </Text>
      )}
    </div>
  ),
);

FormField.displayName = "FormField";

export { FormField };
