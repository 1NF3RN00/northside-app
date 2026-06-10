"use client";

/**
 * LeadDetailDrawer — Lead transcript and contact detail surface
 *
 * Purpose: Immersive mobile drawer / desktop panel for lead intelligence.
 */

import { CheckCircle2, Copy, Mail, MessageSquare, Phone } from "lucide-react";

import { CardGrid, Card } from "@/components/cards";
import { MobileDrawer } from "@/components/mobile";
import { Button, Text } from "@/components/ui";

import type { LeadCardData } from "./LeadCard";

export interface LeadDetailDrawerProps {
  lead: LeadCardData | null;
  onClose: () => void;
  onCopyContact: (lead: LeadCardData) => void;
}

export function LeadDetailDrawer({
  lead,
  onClose,
  onCopyContact,
}: LeadDetailDrawerProps) {
  if (!lead) return null;

  return (
    <MobileDrawer
      open={!!lead}
      onClose={onClose}
      label="Lead Details"
      title="Transcript"
      footer={
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            variant="primary"
            fullWidth
            onClick={() => onCopyContact(lead)}
            className="min-h-touch touch-manipulation"
          >
            <Copy size={18} />
            Copy Contact
          </Button>
          <Button
            variant="operational"
            fullWidth
            className="min-h-touch touch-manipulation"
          >
            <CheckCircle2 size={18} />
            Mark Resolved
          </Button>
        </div>
      }
    >
      <CardGrid layout="operational">
        <Card variant="structured" padding="md">
          <div className="flex items-center gap-2 text-muted-subtle">
            <Mail size={15} aria-hidden="true" />
            <Text variant="caption">Email</Text>
          </div>
          <Text variant="body" className="mt-3 break-all font-semibold">
            {lead.lead_email || "No email"}
          </Text>
        </Card>

        <Card variant="structured" padding="md">
          <div className="flex items-center gap-2 text-muted-subtle">
            <Phone size={15} aria-hidden="true" />
            <Text variant="caption">Phone</Text>
          </div>
          <Text variant="body" className="mt-3 font-semibold">
            {lead.lead_phone || "No phone"}
          </Text>
        </Card>
      </CardGrid>

      <Card variant="structured" padding="md" className="mt-6">
        <Text variant="caption" className="uppercase tracking-label-tight">
          Summary
        </Text>
        <Text variant="body-lg" className="mt-4 leading-relaxed">
          {lead.summary || "No summary available."}
        </Text>
      </Card>

      <div className="mt-8">
        <div className="mb-4 flex items-center gap-3">
          <MessageSquare size={18} aria-hidden="true" />
          <Text variant="body" className="font-semibold">
            Full Transcript
          </Text>
        </div>
        <Card variant="inset" padding="md">
          <Text
            variant="body"
            className="whitespace-pre-wrap leading-relaxed text-muted max-h-[50vh] overflow-y-auto"
          >
            {lead.transcript || "No transcript stored."}
          </Text>
        </Card>
      </div>
    </MobileDrawer>
  );
}
