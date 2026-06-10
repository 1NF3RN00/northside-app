"use client";

/**
 * Executive Dashboard — Mission control and operational oversight
 *
 * Purpose: Executive-grade overview of business infrastructure and live systems.
 * Related: components/dashboard/*, lib/dashboard/useDashboardData
 */

import { useRouter } from "next/navigation";

import {
  BusinessProfilePanel,
  DashboardGrid,
  DashboardLayout,
  DashboardSection,
  ExecutiveHero,
  InfrastructurePanel,
  MetricCard,
  OperationalAlertPanel,
  WorkflowCard,
} from "@/components/dashboard";
import { MobileQuickActions } from "@/components/mobile";
import { Sidebar, getSidebarOffset } from "@/components/navigation";
import { Label } from "@/components/ui";
import { LoadingState } from "@/components/ui";
import { useDashboardData } from "@/lib/dashboard";
import { DASHBOARD_QUICK_ACTIONS } from "@/lib/mobile";
import { useNavigation, useSidebarState } from "@/lib/navigation";
import { cn } from "@/lib/utils";
import { supabase } from "../../lib/supabase";

export default function DashboardPage() {
  const router = useRouter();
  const { isActive } = useNavigation();
  const { collapsed, hydrated, toggle } = useSidebarState();
  const { loading, data } = useDashboardData();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (loading || !data || !hydrated) {
    return <LoadingState message="Loading Dashboard..." />;
  }

  const { business, readinessScore, metrics, systemStatus, workflows, alerts } =
    data;

  return (
    <div className="min-h-screen bg-midnight text-foreground flex">
      <Sidebar
        collapsed={collapsed}
        onToggle={toggle}
        onLogout={handleLogout}
        isActive={isActive}
      />

      <main
        className={cn(
          "layout-shell min-w-0 flex-1 overflow-y-auto transition-nav",
          getSidebarOffset(collapsed),
        )}
      >
        <DashboardLayout>
          {/* Tier 1 — Executive Overview */}
          <ExecutiveHero
            businessName={business.business_name}
            readinessScore={readinessScore}
          />

          <MobileQuickActions actions={DASHBOARD_QUICK_ACTIONS} />

          {/* Tier 1 — Primary Operational Metrics */}
          <DashboardSection label="Operational metrics">
            <DashboardGrid variant="metrics">
              {metrics.map((metric) => (
                <MetricCard key={metric.id} metric={metric} />
              ))}
            </DashboardGrid>
          </DashboardSection>

          {/* Tier 2 — Active Workflows */}
          <DashboardSection label="Active workflows">
            <Label tone="muted" size="sm" className="block">
              Workflow Visibility
            </Label>
            <DashboardGrid variant="workflows">
              {workflows.map((workflow) => (
                <WorkflowCard key={workflow.id} workflow={workflow} />
              ))}
            </DashboardGrid>
          </DashboardSection>

          {/* Tier 2 — Executive Panels */}
          <DashboardSection label="Executive panels">
            <DashboardGrid variant="panels">
              <BusinessProfilePanel business={business} />
              <InfrastructurePanel items={systemStatus} />
            </DashboardGrid>
          </DashboardSection>

          {/* Tier 2 — Operational Alerts */}
          <OperationalAlertPanel alerts={alerts} />
        </DashboardLayout>
      </main>
    </div>
  );
}
