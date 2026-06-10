/**
 * Trend Utilities — Momentum and change visibility
 *
 * Purpose: Compute week-over-week and period trends from operational data.
 */

import type { TrendData, TrendDirection } from "./types";

export function computeTrend(
  current: number,
  prior: number,
  unit = "vs prior period",
): TrendData {
  if (current > prior) {
    const delta = prior === 0 ? 100 : Math.round(((current - prior) / prior) * 100);
    return {
      direction: "up",
      label: `+${current - prior} ${unit}`,
      delta,
    };
  }

  if (current < prior) {
    const delta = prior === 0 ? 0 : Math.round(((current - prior) / prior) * 100);
    return {
      direction: "down",
      label: `${current - prior} ${unit}`,
      delta,
    };
  }

  return {
    direction: "neutral",
    label: "Stable",
    delta: 0,
  };
}

export function trendFromDelta(
  delta: number,
  label?: string,
): TrendData {
  let direction: TrendDirection = "neutral";
  if (delta > 0) direction = "up";
  else if (delta < 0) direction = "down";

  return {
    direction,
    label: label ?? (delta === 0 ? "Stable" : `${delta > 0 ? "+" : ""}${delta}%`),
    delta,
  };
}

export function filterByDateRange<T extends { created_at: string }>(
  items: T[],
  days: number,
  referenceDate = new Date(),
): T[] {
  const cutoff = new Date(referenceDate);
  cutoff.setDate(cutoff.getDate() - days);
  return items.filter((item) => new Date(item.created_at) >= cutoff);
}

export function countInPeriod<T extends { created_at: string }>(
  items: T[],
  start: Date,
  end: Date,
): number {
  return items.filter((item) => {
    const d = new Date(item.created_at);
    return d >= start && d < end;
  }).length;
}
