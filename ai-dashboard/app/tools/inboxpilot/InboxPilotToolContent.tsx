"use client";

import {
  Brain,
  Mail,
  MousePointerClick,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

import {
  ToolExtensionMockup,
  ToolLandingPage,
} from "@/components/tools";

const CHROME_STORE_URL =
  "https://chromewebstore.google.com/detail/inboxpilot/aemnchkhdidcaemhhippmolhphpfcddo?authuser=1&hl=en&pli=1";

const FEATURES = [
  {
    title: "AI Email Drafting",
    description: "Generate fast, professional replies inside Gmail.",
    icon: Sparkles,
  },
  {
    title: "Context-Aware Responses",
    description: "AI understands the conversation before generating responses.",
    icon: Brain,
  },
  {
    title: "One-Click Workflow",
    description: "Designed to reduce friction and speed up communication.",
    icon: MousePointerClick,
  },
  {
    title: "Clean Native Experience",
    description: "Feels integrated directly into your inbox workflow.",
    icon: Workflow,
  },
  {
    title: "Productivity Focused",
    description:
      "Built for founders, operators, sales teams, and professionals.",
    icon: Zap,
  },
];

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

export function InboxPilotToolContent() {
  return (
    <ToolLandingPage
      productName="InboxPilot"
      category="Chrome Extension / AI Email Assistant"
      headline="Write Faster. Respond Smarter."
      supportingCopy="InboxPilot helps you generate polished email responses directly inside Gmail using AI-powered context-aware drafting."
      ctaLabel="Install Extension"
      ctaHref={CHROME_STORE_URL}
      ctaExternal
      icon={Mail}
      features={FEATURES}
      workflowSteps={WORKFLOW_STEPS}
      visual={<ToolExtensionMockup productName="InboxPilot" />}
    />
  );
}
