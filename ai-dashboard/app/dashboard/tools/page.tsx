"use client";

/**
 * Tools Page — Operational tool stack overview
 */

import {
  Mail,
  MessageSquare,
  Phone,
  Star,
  Image,
  ArrowRight,
  Cpu,
} from "lucide-react";

import {
  Badge,
  Heading,
  Label,
  Text,
} from "@/components/ui";
import { MobileWorkspaceLayout } from "@/components/mobile";
import {
  CardGrid,
  ExecutiveCard,
  OperationalCard,
} from "@/components/cards";
import { NavBackButton } from "@/components/navigation";
import { useRouter } from "next/navigation";

const tools = [
  {
    title: "InboxPilot",
    description: "Email drafting and smart replies directly inside Gmail.",
    icon: Mail,
    status: "Active" as const,
    route: "/dashboard/tools/inboxpilot",
  },
  {
    title: "Website Chatbot",
    description: "Deploy a Brain-connected chatbot directly onto your website.",
    icon: MessageSquare,
    status: "In Development" as const,
    route: "/dashboard/tools/chatbot",
  },
  {
    title: "Social Generator",
    description: "Generate captions, posts, hooks, and branded social content instantly.",
    icon: Image,
    status: "In Development" as const,
    route: "/dashboard/tools/social",
  },
  {
    title: "Review Responder",
    description: "Generate intelligent, human-sounding review responses.",
    icon: Star,
    status: "Planned" as const,
    route: "/dashboard/tools/review-responder",
  },
  {
    title: "Missed Call Recovery",
    description: "Automatically text and follow up with missed inbound leads.",
    icon: Phone,
    status: "Planned" as const,
    route: "/dashboard/tools/calls",
  },
];

function statusBadge(status: string) {
  if (status === "Active") return <Badge variant="success">Active</Badge>;
  if (status === "In Development") return <Badge variant="warning">In Development</Badge>;
  return <Badge variant="default">Planned</Badge>;
}

export default function ToolsPage() {
  const router = useRouter();

  return (
    <MobileWorkspaceLayout wide>
      <NavBackButton label="Dashboard" to="/dashboard" />

      <ExecutiveCard padding="lg">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-surface sm:size-14">
            <Cpu size={22} className="text-accent-muted" />
          </div>
          <div>
            <Label size="md">Tool Stack</Label>
            <Heading
              level="hero"
              as="h1"
              className="mt-2 text-3xl sm:text-4xl"
            >
              Operational Tools
            </Heading>
          </div>
        </div>
        <Text variant="body" className="layout-prose mt-5">
          Centralized access to communication, automation, lead recovery, and
          content systems powering your business infrastructure.
        </Text>
      </ExecutiveCard>

      <CardGrid layout="operational">
        {tools.map((tool) => (
          <OperationalCard
            key={tool.title}
            title={tool.title}
            description={tool.description}
            icon={tool.icon}
            onClick={() => router.push(tool.route)}
            footer={
              <div className="flex items-center justify-between">
                {statusBadge(tool.status)}
                <ArrowRight size={16} className="text-muted-quiet" />
              </div>
            }
          />
        ))}
      </CardGrid>
    </MobileWorkspaceLayout>
  );
}
