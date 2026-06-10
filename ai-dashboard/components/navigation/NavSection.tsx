/**
 * NavSection — Grouped navigation section with operational label
 */

"use client";

import { Label } from "@/components/ui";
import type { NavRoute } from "@/lib/navigation";
import { NavItem } from "./NavItem";

export interface NavSectionProps {
  label: string;
  items: NavRoute[];
  isActive: (route: string) => boolean;
  onNavigate?: () => void;
  compact?: boolean;
}

export function NavSection({
  label,
  items,
  isActive,
  onNavigate,
  compact = false,
}: NavSectionProps) {
  return (
    <div className="space-y-2">
      <Label tone="muted" size="sm" className="px-3">
        {label}
      </Label>
      <div className="space-y-1">
        {items.map((item) => (
          <NavItem
            key={item.id}
            name={item.name}
            route={item.route}
            icon={item.icon}
            description={item.description}
            active={isActive(item.route)}
            compact={compact}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}
