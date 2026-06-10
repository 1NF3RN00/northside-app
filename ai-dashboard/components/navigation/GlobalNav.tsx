/**
 * GlobalNav — Command-center navigation overlay
 *
 * Purpose: Minimal by default, expands rapidly for full ecosystem traversal.
 * Mobile: Bottom sheet overlay. Desktop: Top-right command panel.
 */

"use client";

import { Compass, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

import { Heading, IconButton, Label, Surface } from "@/components/ui";
import { COMMAND_NAV_SECTIONS } from "@/lib/navigation";
import { useNavigation } from "@/lib/navigation/useNavigation";
import { cn } from "@/lib/utils";
import { NavSection } from "./NavSection";

export interface GlobalNavProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function GlobalNav({ open, onOpenChange }: GlobalNavProps) {
  const router = useRouter();
  const { isActive } = useNavigation();
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => onOpenChange(false), [onOpenChange]);

  const handleNavigate = useCallback(() => {
    close();
  }, [close]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, close]);

  const nav = (
    <>
      {/* Trigger — always visible, minimal footprint */}
      <div
        className="global-nav-trigger fixed top-4 right-4 safe-area-top md:top-5 md:right-5"
        style={{ zIndex: 2147483647 }}
      >
        <IconButton
          title="Open command navigation"
          aria-expanded={open}
          aria-haspopup="dialog"
          size="lg"
          onClick={() => onOpenChange(!open)}
          className={cn(
            "touch-manipulation transition-touch active:scale-[0.95]",
            open && "bg-overlay-nav border-glass-border",
          )}
        >
          {open ? (
            <X size={20} className="text-accent-muted" />
          ) : (
            <Compass size={22} className="text-accent-muted" />
          )}
        </IconButton>
      </div>

      {/* Backdrop */}
      <div
        className={cn(
          "global-nav-backdrop fixed inset-0 bg-midnight-deep/60 backdrop-blur-glass-sm",
          "transition-operational",
          open
            ? "opacity-100 pointer-events-auto mobile-drawer-backdrop"
            : "opacity-0 pointer-events-none",
        )}
        aria-hidden={!open}
        onClick={close}
        style={{ zIndex: 2147483645 }}
      />

      {/* Command panel — bottom sheet on mobile, top-right on desktop */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command navigation"
        aria-hidden={!open}
        ref={panelRef}
        className={cn(
          "global-nav-panel fixed",
          /* Mobile: bottom sheet */
          "inset-x-0 bottom-0 w-full max-h-[85vh] rounded-t-hero",
          "pb-[env(safe-area-inset-bottom)]",
          /* Desktop: top-right panel */
          "md:inset-x-auto md:bottom-auto md:top-5 md:right-5",
          "md:w-command-nav md:max-w-[calc(100vw-2.5rem)]",
          "md:max-h-[calc(100vh-2.5rem)] md:rounded-panel",
          "overflow-y-auto",
          "transition-nav-panel",
          open
            ? "opacity-100 scale-100 pointer-events-auto mobile-drawer-enter md:origin-top-right md:nav-enter"
            : "opacity-0 scale-[0.98] pointer-events-none translate-y-4 md:translate-y-0",
        )}
        style={{ zIndex: 2147483646 }}
      >
        {/* Mobile drag handle */}
        <div className="flex justify-center pt-3 md:hidden" aria-hidden="true">
          <div className="h-1 w-10 rounded-full bg-glass-border" />
        </div>

        <Surface variant="nav" radius="panel" padding="sm" className="pb-6 md:rounded-panel rounded-none border-0 md:border">
          <div className="px-3 pb-5 border-b border-glass-border mb-4">
            <Label>Command Navigation</Label>
            <Heading level="title" as="h2" className="mt-3">
              Northside Intelligence
            </Heading>
            <p className="mt-2 text-body-sm text-muted-subtle">
              Rapid workspace switching across the operational ecosystem.
            </p>
          </div>

          <div className="space-y-6 px-1">
            {COMMAND_NAV_SECTIONS.map((section) => (
              <NavSection
                key={section.id}
                label={section.label}
                items={section.items}
                isActive={isActive}
                onNavigate={handleNavigate}
                compact
              />
            ))}
          </div>

          <div className="mt-6 px-3 pt-4 border-t border-glass-border">
            <button
              type="button"
              onClick={() => {
                close();
                router.push("/dashboard");
              }}
              className={cn(
                "w-full min-h-touch text-left text-body-sm text-muted-subtle",
                "hover:text-accent-muted transition-touch",
                "touch-manipulation active:scale-[0.99]",
              )}
            >
              Return to executive overview →
            </button>
          </div>
        </Surface>
      </div>
    </>
  );

  if (typeof document === "undefined") return null;

  return createPortal(nav, document.body);
}
