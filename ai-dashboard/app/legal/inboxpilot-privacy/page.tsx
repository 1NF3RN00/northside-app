import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { InboxPilotPrivacyPolicy } from "@/components/legal/InboxPilotPrivacyPolicy";
import { LegalPageShell } from "@/components/legal/LegalPageShell";
import { Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "InboxPilot Privacy Policy | Northside Intelligence",
  description:
    "Privacy Policy for InboxPilot — how Northside Intelligence collects, uses, and protects information.",
};

export default function InboxPilotPrivacyPage() {
  return (
    <LegalPageShell wide={false}>
      <Link href="/legal/inboxpilot">
        <Button variant="ghost" size="sm" className="mb-2 -ml-2">
          <ArrowLeft size={16} />
          Back to InboxPilot Legal
        </Button>
      </Link>

      <InboxPilotPrivacyPolicy />
    </LegalPageShell>
  );
}
