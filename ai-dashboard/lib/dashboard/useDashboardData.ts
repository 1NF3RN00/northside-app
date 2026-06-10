/**
 * useDashboardData — Executive dashboard data aggregation
 *
 * Purpose: Loads business profile and operational intelligence for mission control.
 * Preserves existing Supabase queries and business logic.
 */

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase";
import type {
  DashboardData,
  OperationalAlert,
  OperationalMetric,
  SystemStatusItem,
  WorkflowItem,
} from "./types";

function computeReadinessScore(business: {
  phone: string;
  website: string;
  services: string;
  personality_profile: string;
}): number {
  const checks = [
    !!business.phone,
    !!business.website,
    !!business.services,
    !!business.personality_profile,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

function weekStart(date: Date): Date {
  const d = new Date(date);
  d.setDate(d.getDate() - 7);
  return d;
}

export function useDashboardData() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    async function load() {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      if (!user) {
        router.push("/login");
        return;
      }

      const { data: business } = await supabase
        .from("businesses")
        .select(
          "id, business_name, industry, phone, website, services, personality_profile, updated_at",
        )
        .eq("user_id", user.id)
        .maybeSingle();

      if (!business) {
        router.push("/dashboard/setup");
        return;
      }

      const { data: conversations } = await supabase
        .from("chatbot_conversations")
        .select("id, urgency, created_at")
        .eq("bot_id", business.id);

      const leads = conversations ?? [];
      const now = new Date();
      const weekAgo = weekStart(now);
      const twoWeeksAgo = weekStart(weekAgo);

      const leadsThisWeek = leads.filter(
        (l) => new Date(l.created_at) >= weekAgo,
      ).length;
      const leadsLastWeek = leads.filter((l) => {
        const d = new Date(l.created_at);
        return d >= twoWeeksAgo && d < weekAgo;
      }).length;

      const highPriority = leads.filter(
        (l) => l.urgency?.toLowerCase() === "high" || l.urgency?.toLowerCase() === "critical",
      ).length;

      const readinessScore = computeReadinessScore(business);

      let trendDirection: "up" | "down" | "neutral" = "neutral";
      let trendLabel = "Stable this week";

      if (leadsThisWeek > leadsLastWeek) {
        trendDirection = "up";
        trendLabel = `+${leadsThisWeek - leadsLastWeek} vs prior week`;
      } else if (leadsThisWeek < leadsLastWeek) {
        trendDirection = "down";
        trendLabel = `${leadsThisWeek - leadsLastWeek} vs prior week`;
      }

      const metrics: OperationalMetric[] = [
        {
          id: "leads",
          label: "Leads Captured",
          value: leads.length,
          trend: { direction: trendDirection, label: trendLabel },
          status: leads.length > 0 ? "operational" : "standby",
          href: "/dashboard/leads",
        },
        {
          id: "priority",
          label: "Priority Alerts",
          value: highPriority,
          status: highPriority > 0 ? "attention" : "operational",
          href: "/dashboard/leads",
        },
        {
          id: "readiness",
          label: "System Readiness",
          value: `${readinessScore}%`,
          status:
            readinessScore >= 75
              ? "operational"
              : readinessScore >= 50
                ? "active"
                : "attention",
        },
        {
          id: "brain",
          label: "Brain Status",
          value: business.personality_profile ? "Active" : "Configure",
          status: business.personality_profile ? "operational" : "standby",
          href: "/dashboard/brain",
        },
      ];

      const systemStatus: SystemStatusItem[] = [
        {
          id: "brain",
          label: "Business Brain",
          status: business.services ? "operational" : "standby",
          detail: business.services ? "Memory loaded" : "Awaiting configuration",
        },
        {
          id: "auth",
          label: "Authentication",
          status: "operational",
          detail: "Session active",
        },
        {
          id: "dashboard",
          label: "Command Center",
          status: "operational",
          detail: "Executive overview online",
        },
        {
          id: "leads",
          label: "Lead Pipeline",
          status: leads.length > 0 ? "active" : "standby",
          detail:
            leads.length > 0
              ? `${leads.length} conversations tracked`
              : "Awaiting first lead",
        },
      ];

      const workflows: WorkflowItem[] = [
        {
          id: "leads",
          name: "Lead Intelligence",
          description: "Review captured leads and conversation transcripts",
          route: "/dashboard/leads",
          status: leads.length > 0 ? "active" : "standby",
        },
        {
          id: "brain",
          name: "Business Brain",
          description: "Configure operational memory and AI intelligence",
          route: "/dashboard/brain",
          status: business.services ? "operational" : "attention",
        },
        {
          id: "tools",
          name: "Operational Tools",
          description: "Deploy chatbot, review responder, and automations",
          route: "/dashboard/tools",
          status: "active",
        },
      ];

      const alerts: OperationalAlert[] = [];

      if (!business.phone) {
        alerts.push({
          id: "phone",
          message: "Business phone not configured — recovery workflows incomplete",
          severity: "warning",
          route: "/dashboard/brain",
          actionLabel: "Configure Brain",
        });
      }
      if (!business.personality_profile) {
        alerts.push({
          id: "personality",
          message: "AI voice profile not trained — tools operating without personality",
          severity: "warning",
          route: "/dashboard/brain",
          actionLabel: "Open Brain",
        });
      }
      if (highPriority > 0) {
        alerts.push({
          id: "urgency",
          message: `${highPriority} high-priority lead${highPriority > 1 ? "s" : ""} require attention`,
          severity: "info",
          route: "/dashboard/leads",
          actionLabel: "Review Leads",
        });
      }

      setData({
        business,
        readinessScore,
        metrics,
        systemStatus,
        workflows,
        alerts,
      });
      setLoading(false);
    }

    load();
  }, [router]);

  return { loading, data };
}
