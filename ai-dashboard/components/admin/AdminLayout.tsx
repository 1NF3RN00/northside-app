"use client";

import { type ReactNode } from "react";

import { AtmosphericOrb, LoadingState } from "@/components/ui";
import { AdminSidebar, getAdminSidebarOffset } from "@/components/admin/AdminSidebar";
import { useSidebarState } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export interface AdminLayoutProps {
  children: ReactNode;
  email?: string;
  onLogout: () => void;
}

export function AdminLayout({ children, onLogout }: AdminLayoutProps) {
  const { collapsed, hydrated, toggle } = useSidebarState();

  if (!hydrated) {
    return <LoadingState message="Loading admin workspace..." />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-midnight text-foreground">
      <AtmosphericOrb
        tone="accent"
        blur="lg"
        size="lg"
        className="top-[-220px] left-[-220px]"
      />
      <AtmosphericOrb
        tone="blue"
        blur="xl"
        size="md"
        className="bottom-[-220px] right-[-220px]"
      />

      <div className="relative z-raised flex min-h-screen">
        <AdminSidebar
          collapsed={collapsed}
          onToggle={toggle}
          onLogout={onLogout}
        />

        <main
          className={cn(
            "layout-shell min-w-0 flex-1 overflow-y-auto transition-nav safe-area-top",
            getAdminSidebarOffset(collapsed),
          )}
        >
          <div className="layout-container-dashboard layout-stack py-8 sm:py-10">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
