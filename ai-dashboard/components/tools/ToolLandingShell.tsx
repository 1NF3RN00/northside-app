/**
 * ToolLandingShell — Public tool marketing page scaffold
 *
 * Purpose: Consistent atmospheric layout for first-party tool landing pages.
 * Related: LegalPageShell, login page atmospheric treatment
 */

import { MobileWorkspaceLayout } from "@/components/mobile";
import { AtmosphericOrb } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface ToolLandingShellProps {
  children: React.ReactNode;
  className?: string;
}

export function ToolLandingShell({
  children,
  className,
}: ToolLandingShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-midnight text-foreground">
      <div className="absolute inset-0 bg-atmosphere-accent" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AtmosphericOrb
          tone="accent"
          blur="lg"
          size="lg"
          className="top-[-250px] right-[-200px]"
        />
        <AtmosphericOrb
          tone="blue"
          blur="xl"
          size="lg"
          className="bottom-[-300px] left-[-200px]"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-grid-subtle" />

      <MobileWorkspaceLayout
        wide
        className={cn("relative z-raised bg-transparent", className)}
      >
        {children}
      </MobileWorkspaceLayout>
    </div>
  );
}
