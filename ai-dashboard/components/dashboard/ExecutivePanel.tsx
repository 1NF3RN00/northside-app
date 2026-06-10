/**
 * ExecutivePanel — Tier 2 structured overview panel
 *
 * Purpose: Grouped operational intelligence with clear section hierarchy.
 */

import { Heading, Label, Panel } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface ExecutivePanelProps {
  label: string;
  title: string;
  children: React.ReactNode;
  className?: string;
  footer?: React.ReactNode;
}

export function ExecutivePanel({
  label,
  title,
  children,
  className,
  footer,
}: ExecutivePanelProps) {
  return (
    <Panel
      className={cn("h-full", className)}
      header={
        <div>
          <Label tone="muted" size="sm">
            {label}
          </Label>
          <Heading level="title" as="h2" className="mt-2 text-body-lg">
            {title}
          </Heading>
        </div>
      }
      footer={footer}
    >
      {children}
    </Panel>
  );
}
