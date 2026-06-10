/**
 * Mobile Quick Actions — Operational shortcut definitions
 *
 * Purpose: Dashboard and workspace rapid control surfaces.
 */

import { Brain, MessageSquareMore, Settings, Wrench } from "lucide-react";

import type { QuickAction } from "./types";

export const DASHBOARD_QUICK_ACTIONS: QuickAction[] = [
  {
    id: "leads",
    label: "Leads",
    route: "/dashboard/leads",
    icon: MessageSquareMore,
    description: "Review captured leads",
  },
  {
    id: "brain",
    label: "Brain",
    route: "/dashboard/brain",
    icon: Brain,
    description: "Operational memory",
  },
  {
    id: "tools",
    label: "Tools",
    route: "/dashboard/tools",
    icon: Wrench,
    description: "Deploy systems",
  },
  {
    id: "settings",
    label: "Settings",
    route: "/dashboard/settings",
    icon: Settings,
    description: "System config",
  },
];
