"use client";

/**
 * LeadsAnalyticsHeader — Operational intelligence for lead capture
 *
 * Purpose: Executive KPI row with trends, sparklines, and volume chart.
 */

import { useMemo } from "react";

import {
  AnalyticsGrid,
  AnalyticsPanel,
  AnalyticsSection,
  KPIMetric,
  OperationalChart,
} from "@/components/analytics";
import { Card } from "@/components/cards";
import { Dropdown } from "@/components/ui";
import { computeLeadAnalytics, type LeadRecord } from "@/lib/analytics";
import { Filter } from "lucide-react";

export interface LeadsAnalyticsHeaderProps {
  leads: LeadRecord[];
  filteredLeads: LeadRecord[];
  sortBy: string;
  onSortChange: (value: string) => void;
  loading?: boolean;
}

export function LeadsAnalyticsHeader({
  leads,
  filteredLeads,
  sortBy,
  onSortChange,
  loading = false,
}: LeadsAnalyticsHeaderProps) {
  const analytics = useMemo(
    () => computeLeadAnalytics(leads, { filtered: filteredLeads }),
    [leads, filteredLeads],
  );

  return (
    <AnalyticsSection label="Operational metrics">
      <AnalyticsGrid layout="metrics">
        {analytics.kpis.map((kpi) => (
          <KPIMetric key={kpi.id} kpi={kpi} loading={loading} />
        ))}

        <Card
          variant="structured"
          padding="md"
          className="flex flex-col justify-between overflow-visible"
        >
          <div className="flex items-center gap-2 text-muted-subtle">
            <Filter size={16} aria-hidden="true" />
            <span className="text-body-sm">Sort Leads</span>
          </div>
          <Dropdown
            options={[
              { value: "newest", label: "Newest" },
              { value: "oldest", label: "Oldest" },
            ]}
            value={sortBy}
            onValueChange={onSortChange}
            inputSize="sm"
            className="mt-4"
            aria-label="Sort leads"
          />
        </Card>
      </AnalyticsGrid>

      {!loading && filteredLeads.length > 0 && (
        <AnalyticsPanel
          label="Movement"
          title="Lead Volume"
          description="7-day capture activity"
          status={filteredLeads.length > 0 ? "operational" : "standby"}
          className="mt-6"
        >
          <OperationalChart
            data={analytics.volumeSeries}
            tone="accent"
            showLabels
          />
        </AnalyticsPanel>
      )}
    </AnalyticsSection>
  );
}
