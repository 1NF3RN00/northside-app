/**
 * UrgencyBadge — Operational urgency escalation indicator
 *
 * Purpose: Displays urgency escalation state for review triage.
 * Related: Badge primitive
 */

import { Badge } from "@/components/ui";

interface Props {
  urgency: string;
}

const urgencyVariants: Record<
  string,
  "low" | "medium" | "high" | "destructive" | "default"
> = {
  low: "low",
  medium: "medium",
  high: "high",
  critical: "destructive",
};

export default function UrgencyBadge({ urgency }: Props) {
  return (
    <Badge variant={urgencyVariants[urgency] ?? "default"}>
      {urgency}
    </Badge>
  );
}
