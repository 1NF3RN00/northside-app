import type { Metadata } from "next";

import { InboxPilotToolContent } from "./InboxPilotToolContent";

export const metadata: Metadata = {
  title: "InboxPilot | Northside Intelligence",
  description:
    "InboxPilot helps you generate polished email responses directly inside Gmail using AI-powered context-aware drafting.",
};

export default function InboxPilotToolPage() {
  return <InboxPilotToolContent />;
}
