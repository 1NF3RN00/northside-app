/**
 * Time Series Utilities — Operational movement visualization data
 *
 * Purpose: Bucket timestamps into chart-ready series for trend surfaces.
 */

import type { TimeSeriesPoint } from "./types";

const DAY_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function bucketByDay<T extends { created_at: string }>(
  items: T[],
  days = 7,
  referenceDate = new Date(),
): TimeSeriesPoint[] {
  const buckets: TimeSeriesPoint[] = [];

  for (let i = days - 1; i >= 0; i--) {
    const dayStart = new Date(referenceDate);
    dayStart.setHours(0, 0, 0, 0);
    dayStart.setDate(dayStart.getDate() - i);

    const dayEnd = new Date(dayStart);
    dayEnd.setDate(dayEnd.getDate() + 1);

    const count = items.filter((item) => {
      const d = new Date(item.created_at);
      return d >= dayStart && d < dayEnd;
    }).length;

    buckets.push({
      label: DAY_LABELS[dayStart.getDay()],
      value: count,
      timestamp: dayStart.toISOString(),
    });
  }

  return buckets;
}

export function toSparklineValues(points: TimeSeriesPoint[]): number[] {
  return points.map((p) => p.value);
}

export function normalizeSparkline(values: number[]): number[] {
  if (values.length === 0) return [];
  const max = Math.max(...values, 1);
  return values.map((v) => v / max);
}

export function sumValues(points: TimeSeriesPoint[]): number {
  return points.reduce((acc, p) => acc + p.value, 0);
}
