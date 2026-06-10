"use client";

/**
 * ReviewDetailPanel — Expanded operational intelligence workspace
 */

import {
  AlertTriangle,
  Copy,
  MessageSquare,
  ShieldAlert,
  Clock3,
} from "lucide-react";

import { AIReasoningPanel } from "@/components/ai";
import {
  AlertPanel,
  Card,
  CardContent,
  CardGrid,
  CardHeader,
  CardMetric,
  StructuredCard,
} from "@/components/cards";
import { Button, Label, Text } from "@/components/ui";

import ResponseTabs from "./ResponseTabs";

interface Props {
  report: {
    reviews?: { review_text?: string };
    sentiment: string;
    urgency: string;
    reputation_risk?: string;
    review_id?: string;
    created_at: string;
    bot_id?: string;
    professional_response?: string;
    friendly_response?: string;
    firm_response?: string;
  };
}

export default function ReviewDetailPanel({ report }: Props) {
  async function copyReviewText() {
    await navigator.clipboard.writeText(report.reviews?.review_text || "");
  }

  const isHighRisk = report.reputation_risk === "high";
  const isCritical = report.urgency === "critical";

  return (
    <div className="border-t border-glass-border-accent">
      <div className="w-full space-y-8 p-6">
        {(isHighRisk || isCritical) && (
          <div className="space-y-3">
            {isCritical && (
              <AlertPanel
                severity="warning"
                title="Critical Escalation Detected"
                message="This review has been classified as requiring rapid operational attention."
                icon={AlertTriangle}
              />
            )}
            {isHighRisk && (
              <AlertPanel
                severity="destructive"
                title="High Reputation Risk"
                message="Analysis detected elevated reputation or customer retention risk signals."
                icon={ShieldAlert}
              />
            )}
          </div>
        )}

        <AIReasoningPanel
          summary="Review classified and response variants generated from operational memory and sentiment analysis."
          signals={[
            { label: "Sentiment", value: report.sentiment, tier: "primary" },
            { label: "Urgency", value: report.urgency, tier: "primary" },
            {
              label: "Reputation Risk",
              value: report.reputation_risk ?? "—",
              tier: "secondary",
            },
          ]}
          defaultOpen={isHighRisk || isCritical}
        />

        <StructuredCard padding="none">
          <CardHeader className="border-b border-glass-border px-5 py-4">
            <div className="flex items-center gap-3">
              <MessageSquare size={16} className="text-muted-subtle" />
              <span className="font-medium">Source Review</span>
            </div>
            <Button variant="ghost" size="sm" onClick={copyReviewText}>
              <Copy size={14} />
              Copy Review
            </Button>
          </CardHeader>
          <CardContent className="p-5">
            <Text variant="body">{report.reviews?.review_text}</Text>
          </CardContent>
        </StructuredCard>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Clock3 size={16} className="text-muted-subtle" />
            <span className="font-medium">Response Workspace</span>
          </div>
          <ResponseTabs report={report} />
        </div>

        <CardGrid layout="metrics" className="xl:grid-cols-3">
          <CardMetric label="Sentiment" value={report.sentiment} />
          <CardMetric label="Urgency" value={report.urgency} />
          <CardMetric label="Reputation Risk" value={report.reputation_risk ?? "—"} />
        </CardGrid>

        <Card variant="inset" padding="md">
          <Label tone="muted" size="sm">Operational Metadata</Label>
          <div className="mt-4 grid grid-cols-2 gap-4 text-body-sm">
            <div>
              <Text variant="caption">Review ID</Text>
              <p className="mt-1 font-mono text-muted">{report.review_id}</p>
            </div>
            <div>
              <Text variant="caption">Generated</Text>
              <p className="mt-1 text-muted">
                {new Date(report.created_at).toLocaleString()}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
