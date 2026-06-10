"use client";

/**
 * InboxPilot — Gmail email drafting control workspace
 *
 * Purpose: Extension tool control with drafting visibility and Brain integration.
 * Related: AIChatSurface, EmbeddedAIControls, WorkflowPipeline
 */

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Brain,
  ExternalLink,
  Mail,
  Sparkles,
} from "lucide-react";

import {
  AIChatSurface,
  AIReasoningPanel,
  AIStatusIndicator,
  EmbeddedAIControls,
  WorkflowPipeline,
  type ChatMessage,
} from "@/components/ai";
import { AnalyticsGrid, AnalyticsSection, KPIMetric } from "@/components/analytics";
import { AlertPanel, ExecutiveCard } from "@/components/cards";
import { MobileWorkspaceLayout } from "@/components/mobile";
import { NavBackButton } from "@/components/navigation";
import { Button, Heading, Label, LoadingState, Text } from "@/components/ui";
import type { OperationalKPI } from "@/lib/analytics";
import { supabase } from "../../../../lib/supabase";

const CHROME_STORE_URL =
  "https://chromewebstore.google.com/detail/inboxpilot/aemnchkhdidcaemhhippmolhphpfcddo?authuser=1&hl=en&pli=1";

const WORKFLOW_STEPS = [
  {
    step: 1,
    title: "Open Gmail",
    description: "Navigate to the thread you want to respond to.",
  },
  {
    step: 2,
    title: "Click InboxPilot",
    description: "Launch the extension directly inside your compose flow.",
  },
  {
    step: 3,
    title: "Generate a response",
    description: "Create a context-aware draft in seconds.",
  },
  {
    step: 4,
    title: "Edit if needed",
    description: "Review, refine, and personalize before sending.",
  },
  {
    step: 5,
    title: "Send",
    description: "Deliver polished communication without leaving Gmail.",
  },
];

const PREVIEW_MESSAGES: ChatMessage[] = [
  {
    id: "system",
    role: "system",
    content: "InboxPilot draft preview",
  },
  {
    id: "context",
    role: "user",
    content:
      "Can we move the launch to next week? I want to make sure the onboarding flow is ready.",
  },
  {
    id: "draft",
    role: "assistant",
    content:
      "Thanks for the heads-up — moving to next week works on our end. Let's confirm the onboarding checklist is complete by Friday so we can lock the new launch date.",
  },
];

export default function InboxPilotPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [smartReplies, setSmartReplies] = useState(true);
  const [toneSync, setToneSync] = useState(true);
  const [brainConnected, setBrainConnected] = useState(false);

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
        .maybeSingle();

      const { data: brain } = await supabase
        .from("brains")
        .select("id")
        .eq("user_id", user.id)
        .maybeSingle();

      setBrainConnected(!!brain || !!business);

      setLoading(false);
    }

    loadData();
  }, [router]);

  const kpis = useMemo<OperationalKPI[]>(
    () => [
      {
        id: "extension",
        label: "Extension Status",
        value: "Ready",
        status: "operational",
      },
      {
        id: "drafting",
        label: "AI Drafting",
        value: smartReplies ? "Enabled" : "Paused",
        status: smartReplies ? "operational" : "standby",
      },
      {
        id: "tone",
        label: "Tone Sync",
        value: toneSync ? "Active" : "Manual",
        status: toneSync ? "operational" : "standby",
      },
      {
        id: "brain",
        label: "Brain Connection",
        value: brainConnected ? "Connected" : "Pending",
        status: brainConnected ? "operational" : "standby",
      },
    ],
    [smartReplies, toneSync, brainConnected],
  );

  const controls = useMemo(
    () => [
      {
        id: "smart-replies",
        label: "Smart Replies",
        description: "Generate context-aware email drafts inside Gmail.",
        enabled: smartReplies,
        onToggle: () => setSmartReplies(!smartReplies),
      },
      {
        id: "tone-sync",
        label: "Tone Sync",
        description: "Apply business voice profile to generated drafts.",
        enabled: toneSync,
        onToggle: () => setToneSync(!toneSync),
      },
    ],
    [smartReplies, toneSync],
  );

  function openChromeStore() {
    window.open(CHROME_STORE_URL, "_blank", "noopener,noreferrer");
  }

  if (loading) {
    return <LoadingState message="Loading InboxPilot workspace..." />;
  }

  return (
    <MobileWorkspaceLayout wide>
      <NavBackButton label="Tools" to="/dashboard/tools" />

      <ExecutiveCard padding="lg">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-md border border-accent-border bg-accent-surface">
              <Mail size={28} className="text-accent-muted" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Label>Email Assistant</Label>
                <AIStatusIndicator status="operational" label="Active" />
              </div>
              <Heading level="hero" as="h1" className="mt-2 text-4xl sm:text-hero">
                InboxPilot
              </Heading>
              <Text variant="body-lg" className="layout-prose mt-3">
                Generate polished email responses directly inside Gmail using
                AI-powered, context-aware drafting connected to your operational
                memory.
              </Text>
            </div>
          </div>

          <Button onClick={openChromeStore}>
            Install Extension
            <ExternalLink size={18} />
          </Button>
        </div>
      </ExecutiveCard>

      <AlertPanel
        severity="warning"
        title="Install Required"
        message="InboxPilot runs as a Chrome extension inside Gmail. Install the extension, then connect your workspace account from the extension popup."
        icon={AlertTriangle}
      />

      <AnalyticsSection label="Operational metrics">
        <AnalyticsGrid layout="metrics">
          {kpis.map((kpi) => (
            <KPIMetric key={kpi.id} kpi={kpi} />
          ))}
        </AnalyticsGrid>
      </AnalyticsSection>

      <div className="grid gap-form-gap-lg xl:grid-cols-2">
        <EmbeddedAIControls
          title="Tool Controls"
          description="Configure operational behavior for InboxPilot inside Gmail."
          controls={controls}
        />

        <AIChatSurface
          title="Draft Preview"
          description="Example of a context-aware reply generated inside Gmail."
          messages={PREVIEW_MESSAGES}
          disabled
        />
      </div>

      <AIReasoningPanel
        summary="InboxPilot reads thread context inside Gmail, applies your business voice when available, and returns editable drafts without leaving your inbox workflow."
        signals={[
          { label: "Extension", value: "Chrome", tier: "primary" },
          { label: "Drafting Mode", value: smartReplies ? "Smart" : "Manual", tier: "primary" },
          { label: "Tone Engine", value: toneSync ? "Synced" : "Default", tier: "secondary" },
          { label: "Brain Connection", value: brainConnected ? "Active" : "Partial", tier: "passive" },
        ]}
      />

      <WorkflowPipeline
        label="Email Workflow"
        title="How InboxPilot Works"
        steps={WORKFLOW_STEPS}
      />

      <div className="grid gap-form-gap-lg md:grid-cols-2">
        <Button variant="secondary" onClick={() => router.push("/dashboard/brain")}>
          <Brain size={18} />
          Configure Operational Memory
        </Button>
        <Button variant="secondary" onClick={openChromeStore}>
          <Sparkles size={18} />
          Install Extension
        </Button>
      </div>
    </MobileWorkspaceLayout>
  );
}
