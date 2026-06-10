/**
 * SentimentBadge — Operational sentiment indicator
 *
 * Purpose: Rapid scanning and operational awareness for review sentiment.
 * Related: Badge primitive
 */

import { Badge } from "@/components/ui";

interface Props {
  sentiment: string;
}

const sentimentVariants: Record<
  string,
  "positive" | "negative" | "mixed" | "default"
> = {
  positive: "positive",
  negative: "negative",
  mixed: "mixed",
};

export default function SentimentBadge({ sentiment }: Props) {
  return (
    <Badge variant={sentimentVariants[sentiment] ?? "default"}>
      {sentiment}
    </Badge>
  );
}
