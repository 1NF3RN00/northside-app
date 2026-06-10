/**
 * SettingsLayout — Hierarchy-driven settings architecture
 *
 * Purpose: Sidebar navigation + content panels for systematic configuration.
 * Related: docs/UI/Implementation/FORM-ARCHITECTURE.md
 */

"use client";

import { forwardRef, type HTMLAttributes, type ReactNode } from "react";

import { Label, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface SettingsNavItem {
  id: string;
  label: string;
  description?: string;
}

export interface SettingsLayoutProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  navItems: SettingsNavItem[];
  activeSection: string;
  onSectionChange: (id: string) => void;
  children: ReactNode;
  navOrientation?: "sidebar" | "horizontal";
}

const SettingsLayout = forwardRef<HTMLDivElement, SettingsLayoutProps>(
  (
    {
      title,
      description,
      navItems,
      activeSection,
      onSectionChange,
      navOrientation = "sidebar",
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <div ref={ref} className={cn("space-y-form-section", className)} {...props}>
      <div>
        <Label>Configuration</Label>
        <h2 className="mt-3 text-hero font-black text-foreground">{title}</h2>
        {description && (
          <Text variant="body-lg" className="mt-3 max-w-2xl">
            {description}
          </Text>
        )}
      </div>

      <div
        className={cn(
          "grid gap-form-gap-lg",
          navOrientation === "sidebar" &&
            "lg:grid-cols-[var(--width-settings-sidebar)_1fr]",
        )}
      >
        <nav
          aria-label="Settings sections"
          className={cn(
            navOrientation === "horizontal"
              ? "grid gap-2 sm:grid-cols-2 lg:max-w-3xl"
              : "space-y-2 lg:sticky lg:top-8 lg:self-start",
          )}
        >
          {navItems.map((item) => {
            const isActive = item.id === activeSection;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSectionChange(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "w-full text-left rounded-md px-4 py-3 transition-operational border",
                  isActive
                    ? "border-accent-border bg-accent-surface text-accent-muted"
                    : "border-transparent text-muted-subtle hover:bg-glass-subtle hover:text-foreground",
                )}
              >
                <p className="text-body-sm font-semibold">{item.label}</p>
                {item.description && (
                  <p className="text-caption text-muted-quiet mt-0.5">
                    {item.description}
                  </p>
                )}
              </button>
            );
          })}
        </nav>

        <div className="min-w-0">{children}</div>
      </div>
    </div>
  ),
);

SettingsLayout.displayName = "SettingsLayout";

export { SettingsLayout };
