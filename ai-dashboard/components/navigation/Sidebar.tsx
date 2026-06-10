/**
 * Sidebar — Dashboard-only operational sidebar
 *
 * Purpose: Persistent workspace navigation exclusively on /dashboard.
 * Behavior: Expand/collapse with persisted state, active route highlighting.
 * Related: docs/UI/Implementation/NAVIGATION-ARCHITECTURE.md
 */

"use client";

import { ChevronLeft, ChevronRight, LogOut } from "lucide-react";

import { Button } from "@/components/ui";
import { SIDEBAR_NAV } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { NavBrand } from "./NavBrand";
import { NavItem } from "./NavItem";

export interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onLogout: () => void;
  isActive: (route: string) => boolean;
  className?: string;
}

export function Sidebar({
  collapsed,
  onToggle,
  onLogout,
  isActive,
  className,
}: SidebarProps) {
  return (
    <aside
      aria-label="Dashboard navigation"
      className={cn(
        "sidebar-rail fixed left-0 top-0 z-sidebar hidden h-screen flex-col lg:flex",
        "border-r border-glass-border bg-glass-subtle backdrop-blur-glass",
        collapsed ? "w-sidebar-collapsed" : "w-sidebar",
        className,
      )}
    >
      <div className={cn("sidebar-rail-content flex h-full flex-col py-5", collapsed ? "px-2" : "px-5")}>
        <NavBrand collapsed={collapsed} className="mb-8" />

        <nav className="flex-1 space-y-2" aria-label="Primary navigation">
          {SIDEBAR_NAV.map((item) => (
            <NavItem
              key={item.id}
              name={item.name}
              route={item.route}
              icon={item.icon}
              description={item.description}
              active={isActive(item.route)}
              collapsed={collapsed}
            />
          ))}
        </nav>

        <div className="mt-auto space-y-2">
          <Button
            variant="operational"
            fullWidth={!collapsed || undefined}
            onClick={onToggle}
            className={cn("overflow-hidden transition-nav", collapsed && "mx-auto size-12 gap-0 p-0 justify-center")}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <>
                <ChevronLeft size={18} />
                <span className="whitespace-nowrap transition-nav">Collapse Sidebar</span>
              </>
            )}
          </Button>

          <Button
            variant="destructive"
            fullWidth={!collapsed || undefined}
            onClick={onLogout}
            className={cn("overflow-hidden transition-nav", collapsed && "mx-auto size-12 gap-0 p-0 justify-center")}
            aria-label="Logout"
          >
            <LogOut size={18} />
            <span
              className={cn(
                "whitespace-nowrap transition-nav",
                collapsed && "w-0 opacity-0",
              )}
            >
              Logout
            </span>
          </Button>
        </div>
      </div>
    </aside>
  );
}

/** Utility for main content offset based on sidebar state (desktop only) */
export function getSidebarOffset(collapsed: boolean): string {
  return collapsed
    ? "layout-sidebar-offset-collapsed"
    : "layout-sidebar-offset-expanded";
}
