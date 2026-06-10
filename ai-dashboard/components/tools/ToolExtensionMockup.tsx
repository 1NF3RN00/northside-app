/**
 * ToolExtensionMockup — Chrome extension product visual block
 *
 * Purpose: Gmail-integrated extension preview using existing surface primitives.
 */

import { Mail, Sparkles } from "lucide-react";

import { Card } from "@/components/cards";
import { Label, Surface, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface ToolExtensionMockupProps {
  productName?: string;
  className?: string;
}

export function ToolExtensionMockup({
  productName = "InboxPilot",
  className,
}: ToolExtensionMockupProps) {
  return (
    <Surface
      variant="elevated"
      radius="hero"
      padding="none"
      className={cn(
        "transition-panel hover-lift-subtle shadow-panel",
        className,
      )}
    >
      <div className="border-b border-glass-border px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-red-400/80" aria-hidden />
          <span className="size-2.5 rounded-full bg-yellow-400/80" aria-hidden />
          <span className="size-2.5 rounded-full bg-green-400/80" aria-hidden />
        </div>
        <div className="mt-3 rounded-md border border-glass-border bg-overlay-dark px-3 py-2 text-caption text-muted-subtle">
          mail.google.com
        </div>
      </div>

      <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_220px]">
        <div className="border-b border-glass-border p-4 sm:p-5 md:border-b-0 md:border-r">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-md border border-accent-border bg-accent-surface">
              <Mail size={16} className="text-accent-muted" />
            </div>
            <div>
              <p className="text-body-sm font-semibold text-foreground">
                Re: Project timeline update
              </p>
              <Text variant="caption">Thread context loaded</Text>
            </div>
          </div>

          <Card variant="inset" radius="md" padding="md" className="mt-4">
            <Text variant="caption" className="uppercase tracking-label-tight">
              Draft reply
            </Text>
            <p className="mt-3 text-body-sm leading-relaxed text-muted">
              Thanks for the update. The proposed timeline works on our end.
              Let&apos;s confirm the deliverables for phase two and I&apos;ll
              send a summary back to the team.
            </p>
          </Card>
        </div>

        <div className="bg-glass-subtle p-4 sm:p-5">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-accent-muted" />
            <Label tone="accent" size="sm">
              {productName}
            </Label>
          </div>
          <p className="mt-3 text-body-sm font-semibold text-foreground">
            Generate response
          </p>
          <Text variant="caption" className="mt-2 leading-relaxed">
            Context-aware draft ready inside Gmail.
          </Text>

          <div className="mt-4 space-y-2">
            {["Professional", "Concise", "Follow-up"].map((tone) => (
              <div
                key={tone}
                className="rounded-md border border-glass-border bg-overlay-dark px-3 py-2 text-caption text-muted-subtle"
              >
                {tone}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Surface>
  );
}
