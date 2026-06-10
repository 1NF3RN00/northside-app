"use client";

/**
 * AnalyticsOverview — Review Responder operational intelligence
 *
 * Purpose: Executive-grade review metrics with trends, volume charts, and distribution.
 * Related: lib/analytics/reviewAnalytics, components/analytics/*
 */

import { useEffect, useMemo, useState } from "react";

import {
  AnalyticsGrid,
  AnalyticsPanel,
  AnalyticsSection,
  DistributionChart,
  KPIMetric,
  OperationalChart,
} from "@/components/analytics";
import {
  computeReviewAnalytics,
  type ReviewReport,
} from "@/lib/analytics";
import { supabase } from "@/lib/supabase";

export default function AnalyticsOverview() {
  const [reports, setReports] = useState<ReviewReport[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadReports() {
    try {
      const { data, error } = await supabase
        .from("ai_reports")
        .select("sentiment, urgency, reputation_risk, created_at")
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
        return;
      }

      setReports(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReports();
  }, []);

  const analytics = useMemo(
    () => computeReviewAnalytics(reports),
    [reports],
  );

  return (
    <AnalyticsSection label="Operational metrics">
      <AnalyticsGrid layout="scanning">
        {analytics.kpis.map((kpi) => (
          <KPIMetric
            key={kpi.id}
            kpi={kpi}
            variant="analytics"
            loading={loading}
          />
        ))}
      </AnalyticsGrid>

      {!loading && reports.length > 0 && (
        <AnalyticsGrid layout="charts" className="mt-6">
          <AnalyticsPanel
            label="Movement"
            title="Review Volume"
            description="7-day operational activity"
            status={reports.length > 0 ? "operational" : "standby"}
          >
            <OperationalChart
              data={analytics.volumeSeries}
              tone="accent"
              showLabels
            />
          </AnalyticsPanel>

          <AnalyticsPanel
            label="Classification"
            title="Sentiment Distribution"
            description="Operational breakdown by review tone"
          >
            <DistributionChart
              title="Sentiment Mix"
              segments={analytics.sentimentDistribution}
            />
            {analytics.riskDistribution.length > 0 && (
              <DistributionChart
                title="Risk Profile"
                segments={analytics.riskDistribution}
                className="mt-6"
              />
            )}
          </AnalyticsPanel>
        </AnalyticsGrid>
      )}
    </AnalyticsSection>
  );
}
