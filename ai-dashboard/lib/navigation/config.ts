/**
 * Navigation Config — Single source of truth for ecosystem navigation hierarchy.
 *
 * Purpose: Centralized route definitions for Sidebar, GlobalNav, and MobileNav.
 * Related: docs/UI/Implementation/NAVIGATION-ARCHITECTURE.md
 */

import {
  Brain,
  LayoutDashboard,
  MessageSquare,
  MessageSquareMore,
  Settings,
  Star,
  Wrench,
} from "lucide-react";

import type { NavRoute, NavSection } from "./types";
import { NAV_HIDDEN_ROUTES } from "./types";

/** Tier 1 — Primary operational workspaces */
export const PRIMARY_NAV: NavRoute[] = [
  {
    id: "dashboard",
    name: "Dashboard",
    route: "/dashboard",
    icon: LayoutDashboard,
    description: "Executive overview",
  },
  {
    id: "leads",
    name: "Leads",
    route: "/dashboard/leads",
    icon: MessageSquareMore,
    description: "Lead intelligence",
  },
  {
    id: "brain",
    name: "Brain",
    route: "/dashboard/brain",
    icon: Brain,
    description: "Business intelligence",
  },
  {
    id: "tools",
    name: "Tools",
    route: "/dashboard/tools",
    icon: Wrench,
    description: "Operational tools",
  },
];

/** Tier 2 — Tool subsystems (nested under Tools) */
export const TOOL_NAV: NavRoute[] = [
  {
    id: "chatbot",
    name: "Website Chatbot",
    route: "/dashboard/tools/chatbot",
    icon: MessageSquare,
    description: "Deploy AI chatbot",
  },
  {
    id: "review-responder",
    name: "Review Responder",
    route: "/dashboard/tools/review-responder",
    icon: Star,
    description: "Review intelligence",
  },
];

/** Tier 2 — System configuration */
export const SYSTEM_NAV: NavRoute[] = [
  {
    id: "settings",
    name: "Settings",
    route: "/dashboard/settings",
    icon: Settings,
    description: "System configuration",
  },
];

/** Dashboard sidebar navigation — primary workspaces + system */
export const SIDEBAR_NAV: NavRoute[] = [
  PRIMARY_NAV[0],
  PRIMARY_NAV[1],
  PRIMARY_NAV[2],
  PRIMARY_NAV[3],
  ...SYSTEM_NAV,
];

/** Global command nav sections */
export const COMMAND_NAV_SECTIONS: NavSection[] = [
  { id: "workspaces", label: "Workspaces", items: PRIMARY_NAV },
  { id: "system", label: "System", items: SYSTEM_NAV },
];

/** Mobile bottom bar — four primary + opens command nav for more */
export const MOBILE_NAV: NavRoute[] = PRIMARY_NAV;

/** Parent route map for workspace back navigation */
export const NAV_PARENT_MAP: Record<string, { route: string; label: string }> = {
  "/dashboard/leads": { route: "/dashboard", label: "Dashboard" },
  "/dashboard/brain": { route: "/dashboard", label: "Dashboard" },
  "/dashboard/personality": { route: "/dashboard/brain", label: "Brain" },
  "/dashboard/tools": { route: "/dashboard", label: "Dashboard" },
  "/dashboard/tools/chatbot": { route: "/dashboard/tools", label: "Tools" },
  "/dashboard/tools/inboxpilot": { route: "/dashboard/tools", label: "Tools" },
  "/dashboard/tools/review-responder": { route: "/dashboard/tools", label: "Tools" },
  "/dashboard/settings": { route: "/dashboard", label: "Dashboard" },
  "/dashboard/setup": { route: "/dashboard", label: "Dashboard" },
};

/** Resolve the best matching active route for a pathname */
export function resolveActiveRoute(pathname: string): string | null {
  const allRoutes = [
    ...TOOL_NAV,
    ...SYSTEM_NAV,
    ...PRIMARY_NAV,
  ].sort((a, b) => b.route.length - a.route.length);

  for (const item of allRoutes) {
    if (pathname === item.route) return item.route;
    if (item.route !== "/dashboard" && pathname.startsWith(`${item.route}/`)) {
      return item.route;
    }
  }

  if (pathname === "/dashboard") return "/dashboard";

  return null;
}

export function isRouteActive(pathname: string, route: string): boolean {
  if (route === "/dashboard") return pathname === "/dashboard";
  return pathname === route || pathname.startsWith(`${route}/`);
}

export function shouldHideNavigation(pathname: string): boolean {
  return NAV_HIDDEN_ROUTES.some(
    (hidden) => pathname === hidden || pathname.startsWith(`${hidden}/`),
  );
}

export function shouldShowSidebar(pathname: string): boolean {
  return pathname === "/dashboard";
}

export function getNavBackTarget(pathname: string) {
  if (NAV_PARENT_MAP[pathname]) return NAV_PARENT_MAP[pathname];

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length <= 1) return null;

  const parentPath = `/${segments.slice(0, -1).join("/")}`;
  const parent = NAV_PARENT_MAP[parentPath];
  if (parent) return parent;

  return { route: parentPath, label: "Back" };
}
