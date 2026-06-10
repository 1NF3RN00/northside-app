/**
 * DashboardLayout — Executive dashboard page scaffold
 *
 * Purpose: Consistent max-width, spacing, and section rhythm for mission control.
 */

import { cn } from "@/lib/utils";

export interface DashboardLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function DashboardLayout({ children, className }: DashboardLayoutProps) {
  return (
    <div
      className={cn(
        "layout-container-dashboard layout-stack",
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface DashboardSectionProps {
  children: React.ReactNode;
  className?: string;
  label?: string;
}

export function DashboardSection({
  children,
  className,
  label,
}: DashboardSectionProps) {
  return (
    <section className={cn("layout-stack-section", className)} aria-label={label}>
      {children}
    </section>
  );
}
