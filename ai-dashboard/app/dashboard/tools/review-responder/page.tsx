/**
 * Review Responder Dashboard Page
 *
 * Purpose: Operational intelligence layer for review management.
 * Navigation: Uses global NavigationShell — no duplicate nav.
 */

import ReviewFeed from "@/components/review-responder/ReviewFeed";
import AnalyticsOverview from "@/components/review-responder/AnalyticsOverview";
import ReviewResponderSettings from "@/components/review-responder/ReviewResponderSettings";
import { ExecutiveCard } from "@/components/cards";
import { MobileWorkspaceLayout } from "@/components/mobile";
import { NavBackButton } from "@/components/navigation";
import { AtmosphericOrb, Heading, Label, Text } from "@/components/ui";

export default function ReviewResponderPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-midnight text-foreground">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <AtmosphericOrb
          tone="accent"
          blur="md"
          size="md"
          className="top-0 left-1/4"
        />
        <AtmosphericOrb
          tone="blue"
          blur="md"
          size="md"
          className="bottom-0 right-0"
        />
      </div>

      <MobileWorkspaceLayout wide className="relative z-raised bg-transparent">
        <NavBackButton label="Tools" to="/dashboard/tools" />

        <ExecutiveCard padding="lg">
          <Label tone="accent" size="sm">
            Operational Intelligence Layer
          </Label>

          <Heading level="hero" as="h1" className="mt-4 text-4xl sm:text-hero">
            Review Responder
          </Heading>

          <Text variant="body-lg" className="layout-prose mt-4">
            Review intelligence integrated directly into the Northside operational
            platform.
          </Text>
        </ExecutiveCard>

        <AnalyticsOverview />
        <ReviewResponderSettings />
        <ReviewFeed />
      </MobileWorkspaceLayout>
    </div>
  );
}
