import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Scale } from "lucide-react";

import { ExecutiveCard } from "@/components/cards";
import { InboxPilotLegalCards } from "@/components/legal/InboxPilotLegalCards";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { Heading, Label, Text } from "@/components/ui";

export const metadata: Metadata = {
  title: "InboxPilot Legal | Northside Intelligence",
  description:
    "Legal information and privacy policy for InboxPilot, the AI-powered Gmail drafting assistant.",
};

export default function InboxPilotLegalPage() {
  return (
    <LegalPageShell>
      <ExecutiveCard padding="lg">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-surface sm:size-14">
            <Scale size={22} className="text-accent-muted" />
          </div>
          <div>
            <Label size="md">Legal</Label>
            <Heading
              level="hero"
              as="h1"
              className="mt-2 text-3xl sm:text-4xl"
            >
              InboxPilot
            </Heading>
          </div>
        </div>
        <Text variant="body" className="layout-prose mt-5">
          Legal documents and privacy information for InboxPilot, Northside
          Solutions&apos; AI-powered email drafting assistant for Gmail.
        </Text>
      </ExecutiveCard>

      <InboxPilotLegalCards />

      <Text variant="caption" className="text-center">
        Questions? Contact{" "}
        <Link
          href="mailto:support@northsideintelligence.com"
          className="text-accent-muted underline-offset-2 hover:underline"
        >
          support@northsideintelligence.com
        </Link>
        {" · "}
        <Link
          href="/login"
          className="inline-flex items-center gap-1 text-accent-muted underline-offset-2 hover:underline"
        >
          Workspace login
          <ExternalLink size={12} />
        </Link>
      </Text>
    </LegalPageShell>
  );
}
