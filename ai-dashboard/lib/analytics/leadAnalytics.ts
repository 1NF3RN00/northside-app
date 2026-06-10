/**
 * Lead Analytics — Operational intelligence for lead capture systems
 *
 * Purpose: Transform chatbot_conversations into KPIs and chart data.
 */

import { bucketByDay, toSparklineValues } from "./timeSeries";
import { computeTrend, countInPeriod } from "./trends";
import type { OperationalKPI, TimeSeriesPoint } from "./types";

export interface LeadRecord {
  urgency?: string;
  sentiment?: string;
  created_at: string;
}

export interface LeadAnalyticsData {
  kpis: OperationalKPI[];
  volumeSeries: TimeSeriesPoint[];
}

function weekStart(date: Date): Date {
  const d = new Date(date);
  d.setDate(d.getDate() - 7);
  return d;
}

function averageSentimentLabel(leads: LeadRecord[]): string {
  if (leads.length === 0) return "None";

  let total = 0;
  leads.forEach((lead) => {
    const sentiment = lead.sentiment?.toLowerCase();
    if (sentiment === "low") total += 1;
    else if (sentiment === "medium") total += 2;
    else if (sentiment === "high") total += 3;
  });

  const average = Math.round(total / leads.length);
  if (average <= 1) return "Low";
  if (average === 2) return "Medium";
  return "High";
}

export function computeLeadAnalytics(
  leads: LeadRecord[],
  options?: { filtered?: LeadRecord[] },
): LeadAnalyticsData {
  const filtered = options?.filtered ?? leads;
  const now = new Date();
  const weekAgo = weekStart(now);
  const twoWeeksAgo = weekStart(weekAgo);
  const todayStart = new Date(now);
  todayStart.setHours(0, 0, 0, 0);

  const totalLeads = filtered.length;
  const leadsToday = filtered.filter((l) => {
    const d = new Date(l.created_at);
    return d >= todayStart;
  }).length;

  const highUrgency = filtered.filter(
    (l) =>
      l.urgency?.toLowerCase() === "high" ||
      l.urgency?.toLowerCase() === "critical",
  ).length;

  const thisWeek = countInPeriod(filtered, weekAgo, now);
  const lastWeek = countInPeriod(filtered, twoWeeksAgo, weekAgo);

  const volumeSeries = bucketByDay(filtered, 7, now);
  const sparkline = toSparklineValues(volumeSeries);

  const kpis: OperationalKPI[] = [
    {
      id: "total",
      label: "Total Leads",
      value: totalLeads,
      trend: computeTrend(thisWeek, lastWeek, "this week"),
      sparkline,
      status: totalLeads > 0 ? "operational" : "standby",
    },
    {
      id: "today",
      label: "Leads Today",
      value: leadsToday,
      status: leadsToday > 0 ? "active" : "standby",
    },
    {
      id: "urgency",
      label: "High Urgency",
      value: highUrgency,
      status: highUrgency > 0 ? "attention" : "operational",
    },
    {
      id: "sentiment",
      label: "Avg Sentiment",
      value: averageSentimentLabel(filtered),
      status: "active",
    },
  ];

  return { kpis, volumeSeries };
}

export function computeChatbotAnalytics(leads: LeadRecord[], messageCount: number) {
  const base = computeLeadAnalytics(leads);
  const messagesKpi: OperationalKPI = {
    id: "messages",
    label: "Messages Handled",
    value: messageCount,
    status: messageCount > 0 ? "operational" : "standby",
  };

  return {
    ...base,
    kpis: [
      base.kpis[0],
      messagesKpi,
      base.kpis[2],
      base.kpis[3],
    ],
  };
}
