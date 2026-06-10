"use client";

/**
 * ReviewResponderSettings — Operational controls surface
 */

import { EmbeddedAIControls } from "@/components/ai";
import { useState } from "react";

export default function ReviewResponderSettings() {
  const [reviewResponderEnabled, setReviewResponderEnabled] = useState(true);
  const [emailAlertsEnabled, setEmailAlertsEnabled] = useState(true);
  const [pollingVisible, setPollingVisible] = useState(true);

  return (
    <EmbeddedAIControls
      title="Operational Controls"
      description="Configure behavior for the review intelligence system."
      controls={[
        {
          id: "responder",
          label: "Enable Review Responder",
          description: "Controls review processing and operational monitoring.",
          enabled: reviewResponderEnabled,
          onToggle: () => setReviewResponderEnabled(!reviewResponderEnabled),
        },
        {
          id: "alerts",
          label: "Enable Email Alerts",
          description: "Dispatch email notifications for review escalations.",
          enabled: emailAlertsEnabled,
          onToggle: () => setEmailAlertsEnabled(!emailAlertsEnabled),
        },
        {
          id: "polling",
          label: "Polling Visibility",
          description: "Display review ingestion and polling activity state.",
          enabled: pollingVisible,
          onToggle: () => setPollingVisible(!pollingVisible),
        },
      ]}
    />
  );
}
