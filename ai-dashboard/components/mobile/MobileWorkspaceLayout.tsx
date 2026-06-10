/**
 * MobileWorkspaceLayout — Standard mobile page scaffold
 *
 * Purpose: Consistent padding, safe areas, and max-width for operational pages.
 */

import { cn } from "@/lib/utils";

export interface MobileWorkspaceLayoutProps {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
}

export function MobileWorkspaceLayout({
  children,
  className,
  wide = false,
}: MobileWorkspaceLayoutProps) {
  return (
    <div
      className={cn(
        "layout-shell",
        "safe-area-top",
        className,
      )}
    >
      <div
        className={cn(
          "layout-stack",
          wide ? "layout-container-dashboard" : "layout-container-workflow",
        )}
      >
        {children}
      </div>
    </div>
  );
}
