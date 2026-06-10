/**
 * MobileQuickActions — Operational shortcut strip
 *
 * Purpose: Rapid workspace control on mobile dashboard and scanning pages.
 * Visible: mobile-first, hidden on xl when sidebar provides access.
 */

"use client";

import Link from "next/link";

import type { QuickAction } from "@/lib/mobile";
import { cn } from "@/lib/utils";

export interface MobileQuickActionsProps {
  actions: QuickAction[];
  className?: string;
}

export function MobileQuickActions({
  actions,
  className,
}: MobileQuickActionsProps) {
  return (
    <div className={cn("md:hidden", className)}>
      <p className="mb-3 text-caption text-muted-subtle uppercase tracking-label-tight">
        Quick Control
      </p>
      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-none -mx-1 px-1">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.id}
              href={action.route}
              className={cn(
                "flex shrink-0 flex-col items-center gap-2",
                "min-w-[5.5rem] rounded-md border border-glass-border",
                "bg-glass-soft px-4 py-3",
                "touch-manipulation transition-touch",
                "active:scale-[0.97] active:bg-glass-medium",
                "hover:border-accent-border",
              )}
            >
              <span className="flex size-touch items-center justify-center rounded-sm bg-accent-surface border border-accent-border">
                <Icon size={18} className="text-accent-muted" aria-hidden="true" />
              </span>
              <span className="text-caption font-semibold text-foreground">
                {action.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
