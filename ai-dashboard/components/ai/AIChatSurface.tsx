/**
 * AI Chat Surface — Professional operational conversation interface
 *
 * Purpose: Embedded workflow chat — tactical, immersive, not mascot-driven.
 * Related: docs/UI/Implementation/AI-ARCHITECTURE.md
 */

"use client";

import { Send } from "lucide-react";
import { useRef, useEffect, type FormEvent } from "react";

import { Card } from "@/components/cards";
import { Button, Label, Text, Textarea } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: string;
  streaming?: boolean;
}

export interface AIChatSurfaceProps {
  messages: ChatMessage[];
  onSend?: (message: string) => void;
  placeholder?: string;
  title?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}

export function AIChatSurface({
  messages,
  onSend,
  placeholder = "Enter operational prompt...",
  title = "Conversation",
  description,
  disabled = false,
  className,
}: AIChatSurfaceProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const value = inputRef.current?.value.trim();
    if (!value || !onSend) return;
    onSend(value);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <Card variant="structured" radius="card" padding="none" className={className}>
      <div className="border-b border-glass-border px-5 py-4">
        <Label tone="muted" size="sm">
          {title}
        </Label>
        {description && (
          <Text variant="caption" className="mt-1">
            {description}
          </Text>
        )}
      </div>

      <div
        ref={scrollRef}
        className="max-h-ai-chat overflow-y-auto px-5 py-4 space-y-4"
        role="log"
        aria-live="polite"
        aria-label="Conversation messages"
      >
        {messages.length === 0 ? (
          <Text variant="muted" className="py-8 text-center">
            No conversation activity yet.
          </Text>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={cn(
                "max-w-[85%] rounded-md px-4 py-3 text-body-sm leading-relaxed",
                message.role === "user" &&
                  "ml-auto bg-accent-surface border border-accent-border text-foreground",
                message.role === "assistant" &&
                  "bg-glass-subtle border border-glass-border text-muted",
                message.role === "system" &&
                  "mx-auto max-w-full bg-transparent text-caption text-muted-quiet text-center border-0",
              )}
            >
              {message.streaming ? (
                <span className="inline-flex items-center gap-2">
                  {message.content}
                  <span className="inline-flex gap-0.5" aria-hidden="true">
                    <span className="size-1 rounded-full bg-accent-muted animate-live-pulse" />
                    <span className="size-1 rounded-full bg-accent-muted animate-live-pulse [animation-delay:200ms]" />
                    <span className="size-1 rounded-full bg-accent-muted animate-live-pulse [animation-delay:400ms]" />
                  </span>
                </span>
              ) : (
                message.content
              )}
            </div>
          ))
        )}
      </div>

      {onSend && (
        <form
          onSubmit={handleSubmit}
          className="border-t border-glass-border p-4 flex gap-3 items-end"
        >
          <Textarea
            ref={inputRef}
            placeholder={placeholder}
            variant="inset"
            inputSize="sm"
            disabled={disabled}
            className="min-h-[44px] max-h-32 resize-none flex-1"
            rows={1}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          <Button type="submit" size="sm" disabled={disabled} aria-label="Send message">
            <Send size={16} />
          </Button>
        </form>
      )}
    </Card>
  );
}
