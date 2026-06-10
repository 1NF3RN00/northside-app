/**
 * FormGroup — Grouped field layout primitive
 *
 * Purpose: Horizontal or vertical grouping of related form fields.
 */

import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export interface FormGroupProps extends HTMLAttributes<HTMLDivElement> {
  layout?: "stack" | "grid" | "inline";
  columns?: 2 | 3;
  children: ReactNode;
}

const FormGroup = forwardRef<HTMLDivElement, FormGroupProps>(
  ({ layout = "stack", columns = 2, className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        layout === "stack" && "space-y-form-gap",
        layout === "grid" &&
          cn(
            "grid gap-form-gap",
            columns === 2 && "md:grid-cols-2",
            columns === 3 && "md:grid-cols-3",
          ),
        layout === "inline" && "flex flex-wrap gap-form-gap items-end",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  ),
);

FormGroup.displayName = "FormGroup";

export { FormGroup };
