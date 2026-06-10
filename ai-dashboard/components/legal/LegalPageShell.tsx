/**
 * LegalPageShell — Public legal page scaffold
 *
 * Purpose: Consistent atmospheric layout for publicly accessible legal pages.
 */

import { MobileWorkspaceLayout } from "@/components/mobile";
import { AtmosphericOrb } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface LegalPageShellProps {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
}

export function LegalPageShell({
  children,
  className,
  wide = true,
}: LegalPageShellProps) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-midnight text-foreground">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AtmosphericOrb
          tone="accent"
          blur="md"
          size="md"
          className="top-0 left-1/4"
        />
        <AtmosphericOrb
          tone="blue"
          blur="md"
          size="md"
          className="bottom-0 right-0"
        />
      </div>

      <MobileWorkspaceLayout
        wide={wide}
        className={cn("relative z-raised bg-transparent", className)}
      >
        {children}
      </MobileWorkspaceLayout>
    </div>
  );
}
