"use client";

/**
 * Website Chatbot — Operational lead capture control workspace
 *
 * Purpose: Embedded tool control with conversation visibility and workflow integration.
 * Related: AIChatSurface, EmbeddedAIControls, WorkflowPipeline
 */

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Bot,
  Brain,
  MessageSquare,
} from "lucide-react";

import {
  AIChatSurface,
  AIReasoningPanel,
  AIStatusIndicator,
  EmbeddedAIControls,
  WorkflowPipeline,
  type ChatMessage,
} from "@/components/ai";
import {
  AnalyticsGrid,
  AnalyticsPanel,
  AnalyticsSection,
  KPIMetric,
  OperationalChart,
} from "@/components/analytics";
import {
  AlertPanel,
  ExecutiveCard,
} from "@/components/cards";
import { MobileWorkspaceLayout } from "@/components/mobile";
import { NavBackButton } from "@/components/navigation";
import { Button, Heading, Label, LoadingState, Text } from "@/components/ui";
import { computeChatbotAnalytics } from "@/lib/analytics";
import { supabase } from "../../../../lib/supabase";

const WORKFLOW_STEPS = [
  {
    step: 1,
    title: "Engagement",
    description: "System greets visitors and initiates conversation on your website.",
  },
  {
    step: 2,
    title: "Qualification",
    description: "Extracts intent, urgency, contact information, and service needs.",
  },
  {
    step: 3,
    title: "Processing",
    description: "Summarizes conversations, scores urgency, and stores operational data.",
  },
  {
    step: 4,
    title: "Escalation",
    description: "Qualified leads appear in the dashboard with optional email alerts.",
  },
];

export default function WebsiteChatbotPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [toolEnabled, setToolEnabled] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [totalLeads, setTotalLeads] = useState(0);
  const [highUrgency, setHighUrgency] = useState(0);
  const [messagesHandled, setMessagesHandled] = useState(0);
  const [averageSentiment, setAverageSentiment] = useState("Medium");
  const [previewMessages, setPreviewMessages] = useState<ChatMessage[]>([]);
  const [conversations, setConversations] = useState<
    { urgency?: string; sentiment?: string; created_at: string }[]
  >([]);

  useEffect(() => {
    async function loadData() {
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

      const { data: conversations } = await supabase
        .from("chatbot_conversations")
        .select("*")
        .eq("bot_id", business.id);

      const { data: messages } = await supabase
        .from("chatbot_messages")
        .select("id")
        .eq("bot_id", business.id);

      setTotalLeads(conversations?.length || 0);
      setConversations(conversations || []);

      const high =
        conversations?.filter(
          (lead) => lead.urgency?.toLowerCase() === "high",
        ).length || 0;
      setHighUrgency(high);

      setMessagesHandled(messages?.length || 0);

      let total = 0;
      conversations?.forEach((lead) => {
        const sentiment = lead.sentiment?.toLowerCase();
        if (sentiment === "low") total += 1;
        else if (sentiment === "medium") total += 2;
        else if (sentiment === "high") total += 3;
      });

      const avg = Math.round(total / (conversations?.length || 1));
      if (avg <= 1) setAverageSentiment("Low");
      else if (avg === 2) setAverageSentiment("Medium");
      else setAverageSentiment("High");

      if (conversations && conversations.length > 0) {
        const latest = conversations[0];
        setPreviewMessages([
          {
            id: "system",
            role: "system",
            content: `${conversations.length} conversations captured`,
          },
          {
            id: "preview-assistant",
            role: "assistant",
            content: latest.summary || "Lead captured and processed.",
          },
          ...(latest.transcript
            ? [
                {
                  id: "preview-user",
                  role: "user" as const,
                  content:
                    latest.transcript.slice(0, 280) +
                    (latest.transcript.length > 280 ? "…" : ""),
                },
              ]
            : []),
        ]);
      }

      setLoading(false);
    }

    loadData();
  }, [router]);

  const chatbotAnalytics = useMemo(
    () => computeChatbotAnalytics(conversations, messagesHandled),
    [conversations, messagesHandled],
  );

  const controls = useMemo(
    () => [
      {
        id: "tool",
        label: "Website Chatbot",
        description: "Lead capture and customer communication layer on your website.",
        enabled: toolEnabled,
        onToggle: () => setToolEnabled(!toolEnabled),
      },
      {
        id: "alerts",
        label: "Email Alerts",
        description: "Notifications when leads are captured or urgency is detected.",
        enabled: emailAlerts,
        onToggle: () => setEmailAlerts(!emailAlerts),
      },
    ],
    [toolEnabled, emailAlerts],
  );

  if (loading) {
    return <LoadingState message="Loading chatbot workspace..." />;
  }

  return (
    <MobileWorkspaceLayout wide>
      <NavBackButton label="Tools" to="/dashboard/tools" />

      <ExecutiveCard padding="lg">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-md border border-accent-border bg-accent-surface">
              <Bot size={28} className="text-accent-muted" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Label>Lead Capture Tool</Label>
                <AIStatusIndicator
                  status={toolEnabled ? "operational" : "offline"}
                  label={toolEnabled ? "Online" : "Offline"}
                />
              </div>
              <Heading level="hero" as="h1" className="mt-2 text-4xl sm:text-hero">
                Website Chatbot
              </Heading>
              <Text variant="body-lg" className="layout-prose mt-3">
                Embedded lead capture and customer communication operating on
                your website, connected to operational memory and lead intelligence.
              </Text>
            </div>
          </div>

          <Button
            variant={toolEnabled ? "destructive" : "primary"}
            onClick={() => setToolEnabled(!toolEnabled)}
          >
            {toolEnabled ? "Disable Tool" : "Enable Tool"}
          </Button>
        </div>
      </ExecutiveCard>

        <AlertPanel
          severity="warning"
          title="Tone System Not Connected"
          message="This tool uses system-level prompting and is not yet dynamically synced with the business tone engine. Configure voice in Brain → Voice Profile."
          icon={AlertTriangle}
        />

        <AnalyticsSection label="Operational metrics">
          <AnalyticsGrid layout="metrics">
            {chatbotAnalytics.kpis.map((kpi) => (
              <KPIMetric key={kpi.id} kpi={kpi} />
            ))}
          </AnalyticsGrid>

          {conversations.length > 0 && (
            <AnalyticsPanel
              label="Movement"
              title="Lead Capture Volume"
              description="7-day operational activity"
              status="operational"
              className="mt-6"
            >
              <OperationalChart
                data={chatbotAnalytics.volumeSeries}
                tone="accent"
                showLabels
              />
            </AnalyticsPanel>
          )}
        </AnalyticsSection>

        <div className="grid gap-form-gap-lg xl:grid-cols-2">
          <EmbeddedAIControls
            title="Tool Controls"
            description="Configure operational behavior for the website chatbot."
            controls={controls}
          />

          <AIChatSurface
            title="Recent Activity"
            description="Latest conversation activity from your website."
            messages={previewMessages}
            disabled
          />
        </div>

        <AIReasoningPanel
          summary="Lead capture pipeline processes visitor conversations through qualification, urgency scoring, and dashboard delivery."
          signals={[
            { label: "Active Leads", value: String(totalLeads), tier: "primary" },
            { label: "High Urgency", value: String(highUrgency), tier: "primary" },
            { label: "Sentiment Average", value: averageSentiment, tier: "secondary" },
            { label: "Brain Connection", value: "Partial", tier: "passive" },
          ]}
        />

        <WorkflowPipeline
          label="Lead Pipeline"
          title="How Leads Are Captured"
          steps={WORKFLOW_STEPS}
        />

        <div className="grid gap-form-gap-lg md:grid-cols-2">
          <Button
            variant="secondary"
            onClick={() => router.push("/dashboard/brain")}
          >
            <Brain size={18} />
            Configure Operational Memory
          </Button>
          <Button
            variant="secondary"
            onClick={() => router.push("/dashboard/leads")}
          >
            <MessageSquare size={18} />
            View Lead Intelligence
          </Button>
        </div>
    </MobileWorkspaceLayout>
  );
}
