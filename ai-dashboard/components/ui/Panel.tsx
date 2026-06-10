/**
 * Panel — Structured operational container
 *
 * Purpose: Grouped operational content with clear hierarchy.
 * Related: Surface, Card
 */

import { forwardRef } from "react";

import { cn } from "@/lib/utils";
import { Surface, type SurfaceProps } from "./Surface";

export interface PanelProps extends SurfaceProps {
  header?: React.ReactNode;
  footer?: React.ReactNode;
}

const Panel = forwardRef<HTMLDivElement, PanelProps>(
  ({ className, header, footer, children, ...surfaceProps }, ref) => (
    <Surface
      ref={ref}
      variant="structured"
      radius="panel"
      padding="md"
      className={cn("flex flex-col gap-4", className)}
      {...surfaceProps}
    >
      {header && (
        <div className="border-b border-glass-border pb-4">{header}</div>
      )}
      <div className="flex-1">{children}</div>
      {footer && (
        <div className="border-t border-glass-border pt-4">{footer}</div>
      )}
    </Surface>
  ),
);

Panel.displayName = "Panel";

export { Panel };
