"use client";

import { ChevronLeft, ChevronRight, LogOut, Shield } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button, Heading, Text } from "@/components/ui";
import { ADMIN_NAV } from "@/lib/admin/config";
import { cn } from "@/lib/utils";

export interface AdminSidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  onLogout: () => void;
  className?: string;
}

export function AdminSidebar({
  collapsed,
  onToggle,
  onLogout,
  className,
}: AdminSidebarProps) {
  const pathname = usePathname() ?? "";

  return (
    <aside
      aria-label="Admin navigation"
      className={cn(
        "sidebar-rail fixed left-0 top-0 z-sidebar hidden h-screen flex-col lg:flex",
        "border-r border-glass-border bg-glass-subtle backdrop-blur-glass",
        collapsed ? "w-sidebar-collapsed" : "w-sidebar",
        className,
      )}
    >
      <div
        className={cn(
          "sidebar-rail-content flex h-full flex-col py-5",
          collapsed ? "px-2" : "px-5",
        )}
      >
        <div
          className={cn(
            "mb-8 flex w-full items-center overflow-hidden",
            collapsed ? "justify-center gap-0" : "justify-start gap-3",
          )}
        >
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-md",
              "border border-accent-border bg-accent-surface",
              collapsed ? "size-12" : "size-14",
            )}
          >
            <Shield size={collapsed ? 20 : 24} className="text-accent-muted" />
          </div>
          <div
            className={cn(
              "min-w-0 whitespace-nowrap transition-nav",
              collapsed && "w-0 max-w-0 opacity-0",
            )}
          >
            <Heading level="subtitle" as="p" className="text-xl">
              Admin
            </Heading>
            <Text variant="muted" className="text-body-sm">
              Northside Intelligence
            </Text>
          </div>
        </div>

        <nav className="flex-1 space-y-2" aria-label="Admin sections">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.route;

            if (!item.enabled) {
              return (
                <div
                  key={item.id}
                  title={`${item.name} — coming soon`}
                  className={cn(
                    "flex items-center rounded-md font-semibold text-body opacity-40",
                    collapsed
                      ? "mx-auto size-12 justify-center p-0"
                      : "gap-3 px-4 py-3",
                  )}
                  aria-disabled="true"
                >
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-md border border-glass-border bg-glass-subtle">
                    <Icon size={18} className="text-muted-subtle" />
                  </span>
                  {!collapsed && (
                    <span className="min-w-0">
                      <span>{item.name}</span>
                      <Text variant="caption" className="mt-0.5 block text-muted-quiet">
                        Coming soon
                      </Text>
                    </span>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.route}
                aria-current={active ? "page" : undefined}
                title={collapsed ? item.name : undefined}
                className={cn(
                  "group flex items-center rounded-md font-semibold text-body transition-operational",
                  collapsed
                    ? "mx-auto size-12 justify-center gap-0 overflow-hidden border border-transparent p-0"
                    : "gap-3 px-4 py-3",
                  active && !collapsed
                    ? "border border-accent-border bg-accent-surface text-foreground"
                    : "border border-transparent text-foreground hover:bg-glass-medium",
                  collapsed && active && "border-accent-border bg-accent-surface",
                  collapsed &&
                    !active &&
                    "hover:border-glass-border hover:bg-glass-subtle",
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-md border",
                    active
                      ? "border-accent-border bg-accent/20"
                      : "border-glass-border bg-glass-subtle",
                  )}
                >
                  <Icon
                    size={18}
                    className={
                      active ? "text-accent-muted" : "text-muted group-hover:text-accent-muted"
                    }
                  />
                </span>
                {!collapsed && (
                  <span className="min-w-0 overflow-hidden whitespace-nowrap">
                    {item.name}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-2">
          <Button
            variant="operational"
            fullWidth={!collapsed || undefined}
            onClick={onToggle}
            className={cn(
              "overflow-hidden transition-nav",
              collapsed && "mx-auto size-12 gap-0 p-0 justify-center",
            )}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <ChevronRight size={18} />
            ) : (
              <>
                <ChevronLeft size={18} />
                <span className="whitespace-nowrap transition-nav">Collapse</span>
              </>
            )}
          </Button>

          <Button
            variant="destructive"
            fullWidth={!collapsed || undefined}
            onClick={onLogout}
            className={cn(
              "overflow-hidden transition-nav",
              collapsed && "mx-auto size-12 gap-0 p-0 justify-center",
            )}
            aria-label="Sign out"
          >
            <LogOut size={18} />
            <span
              className={cn(
                "whitespace-nowrap transition-nav",
                collapsed && "w-0 opacity-0",
              )}
            >
              Sign out
            </span>
          </Button>
        </div>
      </div>
    </aside>
  );
}

export function getAdminSidebarOffset(collapsed: boolean): string {
  return collapsed
    ? "layout-sidebar-offset-collapsed"
    : "layout-sidebar-offset-expanded";
}
