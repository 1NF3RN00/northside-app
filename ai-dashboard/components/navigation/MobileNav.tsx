/**
 * MobileNav — Premium mobile bottom navigation
 *
 * Purpose: Operational quick access with tactile touch interactions.
 * Behavior: Primary workspaces in bottom bar; opens GlobalNav for full traversal.
 * Visible: md breakpoint and below only.
 */

"use client";

import Link from "next/link";
import { MoreHorizontal } from "lucide-react";

import { MOBILE_NAV } from "@/lib/navigation";
import { useNavigation } from "@/lib/navigation/useNavigation";
import { cn } from "@/lib/utils";

export interface MobileNavProps {
  onOpenCommand: () => void;
}

export function MobileNav({ onOpenCommand }: MobileNavProps) {
  const { isActive, pathname } = useNavigation();

  const showBackContext =
    pathname !== "/dashboard" &&
    pathname.startsWith("/dashboard");

  return (
    <nav
      aria-label="Mobile navigation"
      className={cn(
        "fixed bottom-0 inset-x-0 z-mobile-nav lg:hidden",
        "border-t border-glass-border bg-overlay-nav backdrop-blur-glass-lg",
        "pb-[env(safe-area-inset-bottom)]",
      )}
    >
      <div className="flex items-stretch justify-around px-1 pt-1">
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.route);

          return (
            <Link
              key={item.id}
              href={item.route}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-1 flex-col items-center gap-0.5",
                "min-h-touch py-1.5 rounded-md",
                "touch-manipulation transition-touch",
                "active:scale-[0.95]",
                active
                  ? "text-accent-muted"
                  : "text-muted-subtle",
              )}
            >
              <span
                className={cn(
                  "flex size-touch items-center justify-center rounded-md",
                  active && "bg-accent-surface border border-accent-border",
                )}
              >
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="text-caption truncate max-w-full px-1 font-medium">
                {item.name}
              </span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={onOpenCommand}
          aria-label="Open command navigation"
          className={cn(
            "flex flex-1 flex-col items-center gap-0.5",
            "min-h-touch py-1.5 rounded-md",
            "touch-manipulation transition-touch",
            "active:scale-[0.95]",
            "text-muted-subtle",
            showBackContext && "text-accent-muted",
          )}
        >
          <span className="flex size-touch items-center justify-center rounded-md">
            <MoreHorizontal size={20} aria-hidden="true" />
          </span>
          <span className="text-caption font-medium">More</span>
        </button>
      </div>
    </nav>
  );
}

/** Bottom padding utility for pages with mobile nav */
export const mobileNavOffsetClassName =
  "pb-[calc(var(--height-mobile-nav)+env(safe-area-inset-bottom))] lg:pb-0";
