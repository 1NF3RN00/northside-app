/**
 * Navigation Types — Shared type definitions for the navigation system.
 */

import type { LucideIcon } from "lucide-react";

export interface NavRoute {
  id: string;
  name: string;
  route: string;
  icon: LucideIcon;
  description: string;
}

export interface NavSection {
  id: string;
  label: string;
  items: NavRoute[];
}

export type SidebarMode = "expanded" | "collapsed";

export const SIDEBAR_STORAGE_KEY = "ms-sidebar-collapsed";

/** Routes where global navigation is hidden to preserve immersion. */
export const NAV_HIDDEN_ROUTES = [
  "/login",
  "/admin",
  "/admin/login",
  "/extension-login",
  "/extension-connected",
  "/dashboard/extension-connect",
  "/dashboard/extension-connected",
  "/legal",
  "/tools",
];

/** Routes where the dashboard sidebar is shown. */
export const SIDEBAR_ROUTES = ["/dashboard"];
