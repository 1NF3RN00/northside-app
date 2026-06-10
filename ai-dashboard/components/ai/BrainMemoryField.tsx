/**
 * Brain Memory Field — Operational memory input with hierarchy
 *
 * Purpose: Individual brain memory segment with completeness visibility.
 */

import { type LucideIcon } from "lucide-react";

import { FormField } from "@/components/forms";
import { Textarea } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface BrainMemoryFieldProps {
  id: string;
  label: string;
  hint?: string;
  icon?: LucideIcon;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  tier?: "primary" | "secondary" | "passive";
  minHeight?: string;
  footer?: React.ReactNode;
}

export function BrainMemoryField({
  id,
  label,
  hint,
  icon: Icon,
  value,
  onChange,
  placeholder,
  tier = "primary",
  minHeight,
  footer,
}: BrainMemoryFieldProps) {
  const configured = value.trim().length > 0;

  return (
    <FormField
      label={label}
      htmlFor={id}
      hint={hint}
      tier={tier}
    >
      {Icon && (
        <div className="flex items-center gap-2 text-accent-muted font-semibold text-body-sm mb-3">
          <Icon size={16} />
          <span>{label}</span>
          <span
            className={cn(
              "ml-auto text-caption font-medium",
              configured ? "text-success" : "text-muted-quiet",
            )}
          >
            {configured ? "Configured" : "Empty"}
          </span>
        </div>
      )}
      <Textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        variant="operational"
        className={minHeight}
      />
      {footer}
    </FormField>
  );
}
