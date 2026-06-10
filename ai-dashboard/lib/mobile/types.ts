/**
 * Mobile Types — Responsive ecosystem data structures
 *
 * Related: docs/UI/Implementation/MOBILE-ARCHITECTURE.md
 */

import type { LucideIcon } from "lucide-react";

export interface QuickAction {
  id: string;
  label: string;
  route: string;
  icon: LucideIcon;
  description?: string;
}

export interface MobileFilterOption {
  value: string;
  label: string;
}
