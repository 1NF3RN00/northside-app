/**
 * Analytics Types — Operational intelligence data structures
 *
 * Purpose: Shared types for metrics, trends, and chart data across the ecosystem.
 * Related: docs/UI/Implementation/ANALYTICS-ARCHITECTURE.md
 */

export type TrendDirection = "up" | "down" | "neutral";

export interface TrendData {
  direction: TrendDirection;
  label: string;
  /** Percentage change when computable */
  delta?: number;
}

export interface TimeSeriesPoint {
  label: string;
  value: number;
  timestamp?: string;
}

export interface DistributionSegment {
  id: string;
  label: string;
  value: number;
  tone?: "accent" | "success" | "warning" | "destructive" | "muted";
}

export interface OperationalKPI {
  id: string;
  label: string;
  value: string | number;
  trend?: TrendData;
  sparkline?: number[];
  status?: "operational" | "active" | "standby" | "attention";
  href?: string;
}

export interface ChartSeries {
  id: string;
  label: string;
  data: TimeSeriesPoint[];
  tone?: "accent" | "success" | "warning" | "destructive";
}
