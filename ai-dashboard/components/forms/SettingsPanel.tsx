/**
 * SettingsPanel — Layered configuration panel surface
 *
 * Purpose: Individual settings group within SettingsLayout architecture.
 */

import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { Surface } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface SettingsPanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: "md" | "lg";
}

const SettingsPanel = forwardRef<HTMLDivElement, SettingsPanelProps>(
  ({ className, children, padding = "lg", ...props }, ref) => (
    <Surface
      ref={ref}
      variant="structured"
      radius="card"
      padding={padding}
      className={cn("space-y-form-gap-lg", className)}
      {...props}
    >
      {children}
    </Surface>
  ),
);

SettingsPanel.displayName = "SettingsPanel";

export { SettingsPanel };
