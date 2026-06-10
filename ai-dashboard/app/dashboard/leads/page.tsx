"use client";

/**
 * Leads Page — Lead intelligence workspace
 *
 * Purpose: Operational lead monitoring with mobile-first touch surfaces.
 * Related: LeadsAnalyticsHeader, LeadCard, LeadDetailDrawer
 */

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { LeadsAnalyticsHeader } from "@/components/leads/LeadsAnalyticsHeader";
import { LeadCard, type LeadCardData } from "@/components/leads/LeadCard";
import { LeadDetailDrawer } from "@/components/leads/LeadDetailDrawer";
import {
  MobileFilterBar,
  MobilePageHeader,
  MobileWorkspaceLayout,
} from "@/components/mobile";
import { NavBackButton } from "@/components/navigation";
import { LoadingState } from "@/components/ui";
import { supabase } from "../../../lib/supabase";

const TIMEFRAME_OPTIONS = [
  { value: "all", label: "All" },
  { value: "year", label: "Year" },
  { value: "month", label: "Month" },
  { value: "week", label: "Week" },
];

export default function LeadsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [leads, setLeads] = useState<LeadCardData[]>([]);
  const [selectedLead, setSelectedLead] = useState<LeadCardData | null>(null);
  const [timeframe, setTimeframe] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  useEffect(() => {
    async function loadLeads() {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      if (!user) {
        router.push("/login");
        return;
      }

      const { data: business } = await supabase
        .from("businesses")
        .select("id")
        .eq("user_id", user.id)
        .single();

      if (!business) {
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("chatbot_conversations")
        .select("*")
        .eq("bot_id", business.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
      } else {
        setLeads(data || []);
      }

      setLoading(false);
    }

    loadLeads();
  }, [router]);

  const filteredLeads = useMemo(() => {
    const now = new Date();
    let filtered = [...leads];

    if (timeframe !== "all") {
      filtered = filtered.filter((lead) => {
        const leadDate = new Date(lead.created_at);
        const diff = now.getTime() - leadDate.getTime();
        const days = diff / (1000 * 60 * 60 * 24);

        if (timeframe === "week") return days <= 7;
        if (timeframe === "month") return days <= 30;
        if (timeframe === "year") return days <= 365;
        return true;
      });
    }

    if (sortBy === "oldest") {
      filtered.sort(
        (a, b) =>
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime(),
      );
    } else {
      filtered.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      );
    }

    return filtered;
  }, [leads, timeframe, sortBy]);

  async function copyContact(lead: LeadCardData) {
    const text = lead.lead_email || lead.lead_phone;
    if (!text) return;
    await navigator.clipboard.writeText(text);
  }

  if (loading) {
    return <LoadingState message="Loading leads..." />;
  }

  return (
    <MobileWorkspaceLayout>
      <NavBackButton />

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <MobilePageHeader
          label="Lead Intelligence"
          title="Captured Leads"
          description="Monitor captured leads, urgency signals, and conversation transcripts."
        />
        <MobileFilterBar
          options={TIMEFRAME_OPTIONS}
          value={timeframe}
          onChange={setTimeframe}
          ariaLabel="Filter leads by timeframe"
          className="shrink-0 lg:w-80"
        />
      </div>

      <LeadsAnalyticsHeader
        leads={leads}
        filteredLeads={filteredLeads}
        sortBy={sortBy}
        onSortChange={setSortBy}
        loading={loading}
      />

      <div className="grid grid-cols-1 gap-card-gap-lg xl:grid-cols-2">
        {filteredLeads.map((lead) => (
          <LeadCard
            key={lead.id}
            lead={lead}
            onSelect={setSelectedLead}
          />
        ))}
      </div>

      {filteredLeads.length === 0 && (
        <p className="text-center text-muted-subtle py-12">
          No leads captured for this timeframe.
        </p>
      )}

      <LeadDetailDrawer
        lead={selectedLead}
        onClose={() => setSelectedLead(null)}
        onCopyContact={copyContact}
      />
    </MobileWorkspaceLayout>
  );
}
