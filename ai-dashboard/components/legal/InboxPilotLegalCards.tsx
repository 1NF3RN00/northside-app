"use client";

import Link from "next/link";
import { Mail } from "lucide-react";

import { CardGrid, OperationalCard } from "@/components/cards";
import { Button } from "@/components/ui";

export function InboxPilotLegalCards() {
  return (
    <CardGrid layout="operational">
      <OperationalCard
        title="InboxPilot"
        description="AI-powered email drafting and smart replies directly inside Gmail."
        icon={Mail}
        footer={
          <Link href="/legal/inboxpilot-privacy" className="block">
            <Button fullWidth>Open Privacy Policy</Button>
          </Link>
        }
      />
    </CardGrid>
  );
}
