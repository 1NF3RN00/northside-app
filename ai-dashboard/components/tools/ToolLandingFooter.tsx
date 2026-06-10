/**
 * ToolLandingFooter — Public tool page footer
 */

import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { Text } from "@/components/ui";

export function ToolLandingFooter() {
  return (
    <footer className="border-t border-glass-border pt-8">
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
          href="/legal/inboxpilot"
          className="text-accent-muted underline-offset-2 hover:underline"
        >
          Legal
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
    </footer>
  );
}
