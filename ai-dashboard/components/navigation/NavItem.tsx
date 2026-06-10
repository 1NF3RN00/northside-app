/**
 * NavItem — Unified navigation item primitive
 *
 * Purpose: Consistent nav item styling with active states across all nav systems.
 * Related: Sidebar, GlobalNav, MobileNav
 */

"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { NavLabel } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface NavItemProps {
  name: string;
  route: string;
  icon: LucideIcon;
  description?: string;
  active?: boolean;
  collapsed?: boolean;
  compact?: boolean;
  onNavigate?: () => void;
  className?: string;
}

export function NavItem({
  name,
  route,
  icon: Icon,
  description,
  active = false,
  collapsed = false,
  compact = false,
  onNavigate,
  className,
}: NavItemProps) {
  return (
    <Link
      href={route}
      onClick={onNavigate}
      aria-current={active ? "page" : undefined}
      title={collapsed ? name : undefined}
      className={cn(
        "group flex items-center rounded-md font-semibold text-body",
        "transition-operational",
        "touch-manipulation active:scale-[0.99]",
        collapsed
          ? "mx-auto size-12 justify-center gap-0 overflow-hidden border border-transparent p-0"
          : cn("gap-3", compact ? "min-h-touch px-3 py-3" : "w-full px-4 py-3"),
        active && !collapsed
          ? "bg-accent-surface border border-accent-border text-foreground"
          : "border border-transparent text-foreground hover:bg-glass-medium",
        collapsed && active && "border-accent-border bg-accent-surface",
        collapsed && !active && "hover:border-glass-border hover:bg-glass-subtle",
        className,
      )}
    >
      <span
        className={cn(
          "flex shrink-0 items-center justify-center rounded-md",
          "size-9",
          active && !collapsed
            ? "bg-accent/20 border border-accent-border"
            : "bg-glass-subtle border border-glass-border",
          collapsed && active && "bg-accent/20 border-accent-border",
        )}
      >
        <Icon
          size={18}
          className={active ? "text-accent-muted" : "text-muted group-hover:text-accent-muted transition-operational"}
        />
      </span>

      <span
        className={cn(
          "min-w-0 flex-1 overflow-hidden whitespace-nowrap transition-nav",
          collapsed && "w-0 max-w-0 opacity-0",
        )}
      >
        {compact ? (
          <span>{name}</span>
        ) : (
            <NavLabel
              title={name}
              subtitle={description ?? `Open ${name}`}
              className="min-w-0"
            />
        )}
      </span>

      {!compact && (
        <span
          className={cn(
            "shrink-0 text-muted-quiet transition-nav",
            "group-hover:text-foreground",
            active && "text-accent-muted",
            collapsed && "w-0 opacity-0",
          )}
          aria-hidden="true"
        >
          →
        </span>
      )}
    </Link>
  );
}
