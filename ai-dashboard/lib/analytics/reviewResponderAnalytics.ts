/**
 * ------------------------------------------------------------------
 * REVIEW RESPONDER ANALYTICS SERVICE
 * ------------------------------------------------------------------
 *
 * WHAT THIS FILE DOES:
 * Centralized analytics tracking service for the
 * Review Responder operational subsystem.
 *
 * WHY THIS FILE EXISTS:
 * Analytics events should NEVER:
 * - be scattered across components
 * - use duplicated insert logic
 * - manually construct events repeatedly
 *
 * This file centralizes:
 * - analytics event formatting
 * - tenant-safe tracking
 * - operational event consistency
 *
 * IMPORTANT:
 * This is NOT:
 * - a standalone analytics platform
 * - a disconnected telemetry system
 *
 * This integrates INTO:
 * - existing Northside analytics philosophy
 * - existing operational intelligence systems
 *
 * ARCHITECTURE PHILOSOPHY:
 * Operational analytics are:
 * - system visibility
 * - business intelligence
 * - operational monitoring
 *
 * NOT:
 * vanity metrics.
 *
 * HOW IT INTERACTS:
 * Used by:
 * - frontend operational actions
 * - AI pipeline services
 * - email systems
 * - review workflow systems
 *
 * IMPORTANT:
 * ALL analytics events MUST:
 * - include botId
 * - remain tenant isolated
 * - remain operationally useful
 * ------------------------------------------------------------------
 */

import { supabase } from "@/lib/supabase";

/**
 * ------------------------------------------------------------------
 * ANALYTICS EVENT TYPES
 * ------------------------------------------------------------------
 *
 * WHY STRICT TYPES MATTER:
 * Prevents:
 * - analytics fragmentation
 * - typo-based metrics corruption
 * - inconsistent event naming
 */

export type ReviewResponderEventType =
  | "review_received"
  | "ai_report_generated"
  | "sentiment_detected"
  | "urgency_detected"
  | "reputation_risk_detected"
  | "email_sent"
  | "response_copied"
  | "tool_enabled"
  | "tool_disabled";

/**
 * ------------------------------------------------------------------
 * TRACK ANALYTICS EVENT
 * ------------------------------------------------------------------
 *
 * WHAT THIS DOES:
 * Persists operational analytics events into
 * the existing Northside analytics infrastructure.
 *
 * IMPORTANT:
 * This function intentionally:
 * - avoids giant payloads
 * - stores structured operational metadata
 * - remains lightweight
 *
 * WHY:
 * Analytics systems should:
 * - remain scalable
 * - remain queryable
 * - remain operationally useful
 */

export async function trackReviewResponderEvent({
  botId,

  eventType,

  metadata = {},
}: {
  botId: string;

  eventType: ReviewResponderEventType;

  metadata?: Record<string, any>;
}) {
  try {
    /**
     * --------------------------------------------------------
     * INSERT ANALYTICS EVENT
     * --------------------------------------------------------
     *
     * IMPORTANT:
     * This assumes:
     * existing operational analytics architecture.
     */

    const { error } = await supabase
      .from("analytics_events")
      .insert({
        bot_id: botId,

        event_type: eventType,

        metadata,

        created_at: new Date().toISOString(),
      });

    /**
     * --------------------------------------------------------
     * ERROR HANDLING
     * --------------------------------------------------------
     *
     * IMPORTANT:
     * Analytics failures should NEVER:
     * - crash UI
     * - break workflows
     * - interrupt operations
     */

    if (error) {
      console.error(
        "[ReviewResponderAnalytics] Insert failed",
        error
      );
    }
  } catch (error) {
    console.error(
      "[ReviewResponderAnalytics] Unexpected error",
      error
    );
  }
}