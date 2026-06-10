"use client";

/**
 * ResponseTabs — Operational response tone switching workspace
 */

import { useState } from "react";
import { Copy } from "lucide-react";

import { AIActionBar } from "@/components/ai";
import { StructuredCard } from "@/components/cards";
import { Text } from "@/components/ui";
import { cn } from "@/lib/utils";

interface Props {
  report: {
    professional_response?: string;
    friendly_response?: string;
    firm_response?: string;
    bot_id?: string;
    [key: string]: unknown;
  };
}

export default function ResponseTabs({ report }: Props) {
  const responses = [
    { key: "professional", label: "Professional", content: report.professional_response },
    { key: "friendly", label: "Friendly", content: report.friendly_response },
    { key: "firm", label: "Firm", content: report.firm_response },
  ].filter((r) => r.content);

  const [activeTone, setActiveTone] = useState(responses[0]?.key ?? "professional");

  const activeResponse = responses.find((r) => r.key === activeTone);

  async function copyResponse() {
    if (!activeResponse?.content) return;
    await navigator.clipboard.writeText(activeResponse.content);
  }

  return (
    <StructuredCard padding="none">
      <div className="flex flex-wrap gap-2 border-b border-glass-border p-4">
        {responses.map((response) => {
          const active = response.key === activeTone;
          return (
            <button
              key={response.key}
              type="button"
              onClick={() => setActiveTone(response.key)}
              className={cn(
                "rounded-md px-4 py-2 text-body-sm transition-operational",
                active
                  ? "bg-accent-surface border border-accent-border text-accent-muted font-semibold"
                  : "bg-glass-subtle text-muted hover:bg-glass-medium border border-transparent",
              )}
            >
              {response.label}
            </button>
          );
        })}
      </div>

      <div className="p-5">
        <Text variant="caption">Suggested response</Text>
        <Text variant="body" className="mt-4 whitespace-pre-wrap leading-relaxed">
          {activeResponse?.content}
        </Text>

        <AIActionBar
          actions={[
            {
              id: "copy",
              label: "Copy Response",
              icon: <Copy size={14} />,
              onClick: copyResponse,
            },
          ]}
        />
      </div>
    </StructuredCard>
  );
}
