"use client";

/**
 * LeadCard — Operational lead intelligence card
 *
 * Purpose: Touch-friendly lead surface using unified card system.
 */

import { Calendar, MessageSquare } from "lucide-react";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/cards";
import { Badge, Text } from "@/components/ui";
import UrgencyBadge from "@/components/review-responder/UrgencyBadge";
import { cn } from "@/lib/utils";

export interface LeadCardData {
  id: string;
  lead_email: string;
  lead_phone: string;
  urgency: string;
  sentiment: string;
  summary: string;
  tool_used: string;
  transcript: string;
  created_at: string;
}

export interface LeadCardProps {
  lead: LeadCardData;
  onSelect: (lead: LeadCardData) => void;
}

export function LeadCard({ lead, onSelect }: LeadCardProps) {
  return (
    <Card
      variant="operational"
      padding="md"
      interactive="hover"
      className={cn(
        "w-full cursor-pointer touch-manipulation transition-touch",
        "active:scale-[0.99]",
      )}
      onClick={() => onSelect(lead)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(lead);
        }
      }}
    >
      <CardHeader>
        <div className="space-y-2">
          <Text variant="caption" className="flex items-center gap-2">
            <Calendar size={14} aria-hidden="true" />
            {new Date(lead.created_at).toLocaleString()}
          </Text>
          <Text variant="caption" className="text-muted-subtle">
            {lead.tool_used || "Lead Capture"}
          </Text>
        </div>
        <UrgencyBadge urgency={lead.urgency?.toLowerCase() || "low"} />
      </CardHeader>

      <CardContent className="mt-4">
        <Text variant="body" className="line-clamp-3">
          {lead.summary || "No summary available."}
        </Text>
      </CardContent>

      <CardFooter className="mt-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-muted-subtle">
          <MessageSquare size={15} aria-hidden="true" />
          <Text variant="caption">Sentiment</Text>
          <Badge variant="default">{lead.sentiment || "Unknown"}</Badge>
        </div>
        <Text variant="caption" className="text-accent-muted font-semibold">
          View →
        </Text>
      </CardFooter>
    </Card>
  );
}
