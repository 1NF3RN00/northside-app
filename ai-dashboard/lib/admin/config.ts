import {
  BarChart3,
  CreditCard,
  ScrollText,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface AdminNavItem {
  id: string;
  name: string;
  route: string;
  icon: LucideIcon;
  description: string;
  enabled: boolean;
}

export const ADMIN_NAV: AdminNavItem[] = [
  {
    id: "user-approvals",
    name: "User Approvals",
    route: "/admin",
    icon: Users,
    description: "Review pending access requests",
    enabled: true,
  },
  {
    id: "all-users",
    name: "All Users",
    route: "/admin/users",
    icon: UserCheck,
    description: "View and manage all registered users",
    enabled: true,
  },
  {
    id: "analytics",
    name: "Analytics",
    route: "/admin/analytics",
    icon: BarChart3,
    description: "Platform metrics and trends",
    enabled: false,
  },
  {
    id: "billing",
    name: "Billing",
    route: "/admin/billing",
    icon: CreditCard,
    description: "Subscriptions and invoices",
    enabled: false,
  },
  {
    id: "system-logs",
    name: "System Logs",
    route: "/admin/logs",
    icon: ScrollText,
    description: "Audit and system events",
    enabled: false,
  },
];
