"use client";

/**
 * ReviewCard — Operational review intelligence card
 * Uses unified operational card system.
 */

import { Copy, ShieldAlert } from "lucide-react";
import { useState } from "react";

import {
  AlertPanel,
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  StructuredCard,
} from "@/components/cards";
import { Button, Text } from "@/components/ui";

import ReviewDetailPanel from "./ReviewDetailPanel";
import SentimentBadge from "./SentimentBadge";
import UrgencyBadge from "./UrgencyBadge";

interface Props {
  report: {
    reviews?: { author_name?: string; rating?: number; review_text?: string };
    created_at: string;
    sentiment: string;
    urgency: string;
    reputation_risk?: string;
    professional_response?: string;
  };
}

export default function ReviewCard({ report }: Props) {
  const [expanded, setExpanded] = useState(false);

  async function copyResponse(value: string) {
    await navigator.clipboard.writeText(value);
  }

  return (
    <Card variant="operational" padding="md" interactive="hover" className="group">
      <CardHeader>
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="font-semibold text-body-lg">
              {report.reviews?.author_name}
            </span>
            <span className="text-warning">
              {"★".repeat(report.reviews?.rating || 0)}
            </span>
          </div>
          <Text variant="caption">
            {new Date(report.created_at).toLocaleString()}
          </Text>
        </div>

        <div className="flex items-center gap-3">
          <SentimentBadge sentiment={report.sentiment} />
          <UrgencyBadge urgency={report.urgency} />
        </div>
      </CardHeader>

      <CardContent className="mt-6">
        <Text variant="body">{report.reviews?.review_text}</Text>
      </CardContent>

      {report.reputation_risk === "high" && (
        <div className="mt-5">
          <AlertPanel
            severity="destructive"
            title="High reputation risk"
            message="High reputation risk detected."
            icon={ShieldAlert}
          />
        </div>
      )}

      <StructuredCard padding="md" className="mt-6">
        <div className="flex items-center justify-between">
          <Text variant="caption">Professional Response</Text>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => copyResponse(report.professional_response ?? "")}
          >
            <Copy size={14} />
            Copy
          </Button>
        </div>
        <Text variant="body" className="mt-4">
          {report.professional_response}
        </Text>
      </StructuredCard>

      <CardFooter className="mt-6 border-none pt-0">
        <Button
          variant="ghost"
          size="sm"
          className="px-0"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Hide operational details" : "View operational details"}
        </Button>
      </CardFooter>

      {expanded && <ReviewDetailPanel report={report} />}
    </Card>
  );
}
