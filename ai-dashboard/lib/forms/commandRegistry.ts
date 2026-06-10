/**
 * Command Registry — Operational quick actions for CommandPalette
 *
 * Purpose: Centralized command definitions for search + navigation.
 */

import type { ComponentType } from "react";
import {
  Brain,
  LayoutDashboard,
  MessageSquare,
  MessageSquareMore,
  Settings,
  Star,
  Wrench,
} from "lucide-react";

import {
  COMMAND_NAV_SECTIONS,
  PRIMARY_NAV,
  TOOL_NAV,
  SYSTEM_NAV,
} from "@/lib/navigation/config";

export interface CommandItem {
  id: string;
  label: string;
  description?: string;
  route?: string;
  action?: () => void;
  section: string;
  keywords?: string[];
  icon?: ComponentType<{ size?: number; className?: string }>;
}

export function buildCommandItems(): CommandItem[] {
  const items: CommandItem[] = [];

  for (const section of COMMAND_NAV_SECTIONS) {
    for (const item of section.items) {
      items.push({
        id: item.id,
        label: item.name,
        description: item.description,
        route: item.route,
        section: section.label,
        keywords: [item.name, item.description ?? "", section.label],
        icon: item.icon,
      });
    }
  }

  items.push(
    {
      id: "action-refresh",
      label: "Refresh Current View",
      description: "Reload the active workspace",
      section: "Quick Actions",
      keywords: ["refresh", "reload"],
      action: () => window.location.reload(),
    },
    {
      id: "action-dashboard",
      label: "Return to Dashboard",
      description: "Executive overview",
      route: "/dashboard",
      section: "Quick Actions",
      keywords: ["home", "overview"],
      icon: LayoutDashboard,
    },
  );

  return items;
}

export function filterCommands(query: string, items: CommandItem[]): CommandItem[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return items;

  return items.filter((item) => {
    const haystack = [
      item.label,
      item.description ?? "",
      item.section,
      ...(item.keywords ?? []),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export { PRIMARY_NAV, TOOL_NAV, SYSTEM_NAV, Brain, MessageSquare, MessageSquareMore, Settings, Star, Wrench };
