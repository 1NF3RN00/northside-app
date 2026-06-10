"use client";

import { Label, Panel, Text } from "@/components/ui";
import type { AdminAccessDiagnostics } from "@/lib/admin/getAdminAccessDiagnostics";

function StatusRow({
  label,
  value,
  tone = "default",
}: {
  label: string;
  value: string;
  tone?: "default" | "success" | "error" | "muted";
}) {
  const toneClass =
    tone === "success"
      ? "text-emerald-400"
      : tone === "error"
        ? "text-destructive"
        : tone === "muted"
          ? "text-muted-foreground"
          : "text-foreground";

  return (
    <div className="grid gap-1 sm:grid-cols-[140px_1fr] sm:gap-3">
      <Text variant="caption" className="text-muted-foreground">
        {label}
      </Text>
      <Text variant="caption" className={cnMono(toneClass)}>
        {value}
      </Text>
    </div>
  );
}

function cnMono(className: string) {
  return `font-mono text-xs break-all ${className}`;
}

function lookupLabel(matched: boolean, error: string | null) {
  if (error) return "Error";
  return matched ? "Matched" : "No match";
}

function lookupTone(
  matched: boolean,
  error: string | null,
): "success" | "error" | "muted" {
  if (error) return "error";
  return matched ? "success" : "muted";
}

export interface AdminAccessDiagnosticsPanelProps {
  diagnostics: AdminAccessDiagnostics;
}

export function AdminAccessDiagnosticsPanel({
  diagnostics,
}: AdminAccessDiagnosticsPanelProps) {
  return (
    <Panel
      className="mt-8 border border-glass-border/80 bg-midnight/40"
      header={
        <Label size="sm" tone="muted">
          Authentication diagnostics
        </Label>
      }
    >
      <div className="space-y-3">
        <StatusRow
          label="Session"
          value={diagnostics.authenticated ? "Signed in" : "Not signed in"}
          tone={diagnostics.authenticated ? "success" : "error"}
        />
        <StatusRow
          label="Auth user ID"
          value={diagnostics.session.userId ?? "—"}
        />
        <StatusRow
          label="Session email"
          value={diagnostics.session.email ?? "—"}
        />
        <StatusRow
          label="Email confirmed"
          value={
            diagnostics.session.emailConfirmedAt
              ? diagnostics.session.emailConfirmedAt
              : "Not confirmed"
          }
          tone={diagnostics.session.emailConfirmedAt ? "success" : "muted"}
        />
        <StatusRow
          label="admin_users by user_id"
          value={lookupLabel(
            diagnostics.lookupByUserId.matched,
            diagnostics.lookupByUserId.error,
          )}
          tone={lookupTone(
            diagnostics.lookupByUserId.matched,
            diagnostics.lookupByUserId.error,
          )}
        />
        {diagnostics.lookupByUserId.error && (
          <StatusRow
            label="user_id lookup error"
            value={diagnostics.lookupByUserId.error}
            tone="error"
          />
        )}
        <StatusRow
          label="admin_users by email"
          value={lookupLabel(
            diagnostics.lookupByEmail.matched,
            diagnostics.lookupByEmail.error,
          )}
          tone={lookupTone(
            diagnostics.lookupByEmail.matched,
            diagnostics.lookupByEmail.error,
          )}
        />
        {diagnostics.lookupByEmail.error && (
          <StatusRow
            label="email lookup error"
            value={diagnostics.lookupByEmail.error}
            tone="error"
          />
        )}
      </div>

      {diagnostics.hints.length > 0 && (
        <div className="mt-5 space-y-2 border-t border-glass-border pt-4">
          <Text variant="caption" className="text-muted-foreground">
            What to check
          </Text>
          <ul className="list-disc space-y-2 pl-5">
            {diagnostics.hints.map((hint) => (
              <li key={hint}>
                <Text variant="caption">{hint}</Text>
              </li>
            ))}
          </ul>
        </div>
      )}

      <Text variant="caption" className="mt-4 text-muted-foreground">
        Share this panel with a platform engineer if access should already be
        granted. Compare the auth user ID above with public.admin_users.user_id
        in Supabase.
      </Text>
    </Panel>
  );
}
