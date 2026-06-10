/**
 * Dashboard Types — Operational dashboard data structures
 */

export type SystemStatus = "operational" | "active" | "standby" | "attention";

export interface BusinessProfile {
  id: string;
  business_name: string;
  industry: string;
  phone: string;
  website: string;
  services: string;
  personality_profile: string;
  updated_at?: string;
}

export interface OperationalMetric {
  id: string;
  label: string;
  value: string | number;
  trend?: {
    direction: "up" | "down" | "neutral";
    label: string;
  };
  status: SystemStatus;
  href?: string;
}

export interface SystemStatusItem {
  id: string;
  label: string;
  status: SystemStatus;
  detail?: string;
}

export interface WorkflowItem {
  id: string;
  name: string;
  description: string;
  route: string;
  status: SystemStatus;
}

export interface OperationalAlert {
  id: string;
  message: string;
  severity: "info" | "warning";
  route?: string;
  actionLabel?: string;
}

export interface DashboardData {
  business: BusinessProfile;
  readinessScore: number;
  metrics: OperationalMetric[];
  systemStatus: SystemStatusItem[];
  workflows: WorkflowItem[];
  alerts: OperationalAlert[];
}
