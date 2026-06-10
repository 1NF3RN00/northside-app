/**
 * MobileDrawer — Immersive mobile overlay / desktop side panel
 *
 * Purpose: Full-screen detail surfaces on mobile, restrained panel on desktop.
 * Behavior: Bottom sheet on mobile, right drawer on md+.
 */

"use client";

import { X } from "lucide-react";
import { useEffect } from "react";

import { Heading, IconButton, Label } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  label?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export function MobileDrawer({
  open,
  onClose,
  title,
  label,
  children,
  footer,
}: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-modal flex flex-col md:flex-row md:justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-midnight-deep/70 backdrop-blur-glass-sm mobile-drawer-backdrop"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel — full screen mobile, side panel desktop */}
      <div
        className={cn(
          "relative z-raised flex flex-col",
          "bg-charcoal border-glass-border",
          "w-full h-full md:h-full md:max-w-2xl",
          "md:border-l",
          "rounded-t-hero md:rounded-none",
          "pb-[env(safe-area-inset-bottom)]",
          "mobile-drawer-enter",
        )}
      >
        {/* Drag handle — mobile only */}
        <div className="flex justify-center pt-3 md:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-glass-border" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-5 pt-4 pb-4 md:px-8 md:pt-8 border-b border-glass-border">
          <div>
            {label && (
              <Label tone="muted" size="sm">
                {label}
              </Label>
            )}
            <Heading level="title" as="h2" className="mt-2">
              {title}
            </Heading>
          </div>
          <IconButton
            title="Close"
            size="lg"
            onClick={onClose}
            className="shrink-0 touch-manipulation"
          >
            <X size={20} />
          </IconButton>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 md:px-8 md:py-8">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="border-t border-glass-border px-5 py-4 md:px-8 safe-area-bottom">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
