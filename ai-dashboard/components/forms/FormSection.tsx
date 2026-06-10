/**
 * FormSection — Settings section with operational hierarchy
 *
 * Purpose: Tiered section grouping within settings and configuration workflows.
 */

import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { Heading, Label, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface FormSectionProps extends HTMLAttributes<HTMLElement> {
  title: string;
  label?: string;
  description?: string;
  tier?: "primary" | "secondary" | "passive";
  children: ReactNode;
}

const tierHeading = {
  primary: "title" as const,
  secondary: "subtitle" as const,
  passive: "subtitle" as const,
};

const FormSection = forwardRef<HTMLElement, FormSectionProps>(
  (
    {
      title,
      label,
      description,
      tier = "primary",
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <section
      ref={ref}
      className={cn("space-y-form-gap-lg", className)}
      {...props}
    >
      <div>
        {label && <Label tone="muted" size="sm">{label}</Label>}
        <Heading
          level={tierHeading[tier]}
          as="h3"
          className={cn(label && "mt-2", tier === "passive" && "text-muted")}
        >
          {title}
        </Heading>
        {description && (
          <Text variant="body" className="mt-2 max-w-2xl">
            {description}
          </Text>
        )}
      </div>
      <div className="space-y-form-gap">{children}</div>
    </section>
  ),
);

FormSection.displayName = "FormSection";

export { FormSection };
