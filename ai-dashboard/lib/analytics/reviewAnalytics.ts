/**
 * Review Responder Analytics — Operational intelligence aggregation
 *
 * Purpose: Transform ai_reports into KPIs, trends, and chart data.
 */

import { bucketByDay, toSparklineValues } from "./timeSeries";
import { computeTrend, countInPeriod } from "./trends";
import type { DistributionSegment, OperationalKPI, TimeSeriesPoint } from "./types";

export interface ReviewReport {
  sentiment: string;
  urgency: string;
  reputation_risk: string;
  created_at: string;
}

export interface ReviewAnalyticsData {
  kpis: OperationalKPI[];
  volumeSeries: TimeSeriesPoint[];
  sentimentDistribution: DistributionSegment[];
  riskDistribution: DistributionSegment[];
}

function weekStart(date: Date): Date {
  const d = new Date(date);
  d.setDate(d.getDate() - 7);
  return d;
}

export function computeReviewAnalytics(
  reports: ReviewReport[],
): ReviewAnalyticsData {
  const now = new Date();
  const weekAgo = weekStart(now);
  const twoWeeksAgo = weekStart(weekAgo);

  const totalReviews = reports.length;
  const positiveReviews = reports.filter((r) => r.sentiment === "positive").length;
  const negativeReviews = reports.filter((r) => r.sentiment === "negative").length;
  const neutralReviews = reports.filter((r) => r.sentiment === "neutral").length;
  const criticalReviews = reports.filter((r) => r.urgency === "critical").length;
  const highRiskReviews = reports.filter((r) => r.reputation_risk === "high").length;

  const sentimentScore =
    totalReviews === 0 ? 0 : Math.round((positiveReviews / totalReviews) * 100);

  const thisWeek = countInPeriod(reports, weekAgo, now);
  const lastWeek = countInPeriod(reports, twoWeeksAgo, weekAgo);

  const volumeSeries = bucketByDay(reports, 7, now);
  const sparkline = toSparklineValues(volumeSeries);

  const negativeThisWeek = countInPeriod(
    reports.filter((r) => r.sentiment === "negative"),
    weekAgo,
    now,
  );
  const negativeLastWeek = countInPeriod(
    reports.filter((r) => r.sentiment === "negative"),
    twoWeeksAgo,
    weekAgo,
  );

  const kpis: OperationalKPI[] = [
    {
      id: "reviews",
      label: "Reviews Processed",
      value: totalReviews,
      trend: computeTrend(thisWeek, lastWeek, "this week"),
      sparkline,
      status: totalReviews > 0 ? "operational" : "standby",
    },
    {
      id: "sentiment",
      label: "Sentiment Health",
      value: `${sentimentScore}%`,
      trend:
        sentimentScore >= 70
          ? { direction: "up", label: "Healthy range" }
          : sentimentScore >= 40
            ? { direction: "neutral", label: "Monitor closely" }
            : { direction: "down", label: "Below threshold" },
      status:
        sentimentScore >= 70
          ? "operational"
          : sentimentScore >= 40
            ? "attention"
            : "attention",
    },
    {
      id: "negative",
      label: "Negative Reviews",
      value: negativeReviews,
      trend: computeTrend(negativeThisWeek, negativeLastWeek, "this week"),
      status: negativeReviews > 0 ? "attention" : "operational",
    },
    {
      id: "critical",
      label: "Critical Escalations",
      value: criticalReviews,
      status: criticalReviews > 0 ? "attention" : "operational",
    },
    {
      id: "risk",
      label: "High Risk",
      value: highRiskReviews,
      status: highRiskReviews > 0 ? "attention" : "operational",
    },
  ];

  const sentimentDistribution: DistributionSegment[] = [
    { id: "positive", label: "Positive", value: positiveReviews, tone: "success" as const },
    { id: "neutral", label: "Neutral", value: neutralReviews, tone: "muted" as const },
    { id: "negative", label: "Negative", value: negativeReviews, tone: "destructive" as const },
  ].filter((s) => s.value > 0 || totalReviews === 0);

  const riskDistribution: DistributionSegment[] = [
    {
      id: "high",
      label: "High Risk",
      value: highRiskReviews,
      tone: "destructive" as const,
    },
    {
      id: "critical",
      label: "Critical Urgency",
      value: criticalReviews,
      tone: "warning" as const,
    },
  ].filter((s) => s.value > 0);

  return {
    kpis,
    volumeSeries,
    sentimentDistribution,
    riskDistribution,
  };
}
