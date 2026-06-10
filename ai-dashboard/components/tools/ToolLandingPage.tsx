"use client";

/**
 * ToolLandingPage — Shared first-party tool marketing page layout
 *
 * Purpose: Reusable landing structure for Northside Intelligence tool pages.
 * Related: WorkflowPipeline, ExecutiveCard, login hero patterns
 */

import type { LucideIcon } from "lucide-react";
import { ExternalLink } from "lucide-react";

import { WorkflowPipeline, type WorkflowStep } from "@/components/ai";
import { AnalyticsSection } from "@/components/analytics";
import { CardGrid, ExecutiveCard, OperationalCard } from "@/components/cards";
import {
  buttonVariants,
  Heading,
  Label,
  Text,
} from "@/components/ui";
import { cn } from "@/lib/utils";

import { ToolLandingFooter } from "./ToolLandingFooter";
import { ToolLandingNav } from "./ToolLandingNav";
import { ToolLandingShell } from "./ToolLandingShell";

export interface ToolLandingFeature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ToolLandingPageProps {
  productName: string;
  category: string;
  headline: string;
  supportingCopy: string;
  ctaLabel: string;
  ctaHref: string;
  ctaExternal?: boolean;
  icon: LucideIcon;
  features: ToolLandingFeature[];
  workflowSteps: WorkflowStep[];
  visual?: React.ReactNode;
}

export function ToolLandingPage({
  productName,
  category,
  headline,
  supportingCopy,
  ctaLabel,
  ctaHref,
  ctaExternal = false,
  icon: Icon,
  features,
  workflowSteps,
  visual,
}: ToolLandingPageProps) {
  const ctaClassName = cn(
    buttonVariants({ variant: "primary", size: "lg" }),
    "hover-lift mt-8 inline-flex sm:mt-10",
  );

  const ctaContent = (
    <>
      {ctaLabel}
      {ctaExternal && <ExternalLink size={18} aria-hidden />}
    </>
  );

  return (
    <ToolLandingShell>
      <ToolLandingNav />

      <section className="grid grid-cols-1 items-center gap-12 xl:grid-cols-2 xl:gap-20">
        <ExecutiveCard padding="lg">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-md border border-accent-border bg-accent-surface">
              <Icon size={28} className="text-accent-muted" />
            </div>
            <div>
              <Label>{category}</Label>
              <Heading
                level="hero"
                as="h1"
                className="mt-2 text-4xl sm:text-hero"
              >
                {headline}
              </Heading>
              <Text variant="body-lg" className="layout-prose mt-3">
                {supportingCopy}
              </Text>
            </div>
          </div>

          {ctaExternal ? (
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaClassName}
            >
              {ctaContent}
            </a>
          ) : (
            <a href={ctaHref} className={ctaClassName}>
              {ctaContent}
            </a>
          )}
        </ExecutiveCard>

        {visual && <div className="relative min-h-[320px] xl:min-h-[420px]">{visual}</div>}
      </section>

      <AnalyticsSection label="Capabilities">
        <CardGrid layout="workflows">
          {features.map((feature) => (
            <OperationalCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
            />
          ))}
        </CardGrid>
      </AnalyticsSection>

      <WorkflowPipeline
        label="How It Works"
        title={`How ${productName} Works`}
        steps={workflowSteps}
      />

      <ExecutiveCard padding="lg">
        <div className="mx-auto max-w-2xl text-center">
          <Label tone="accent">{productName}</Label>
          <Heading level="title" as="h2" className="mt-3 text-3xl sm:text-hero">
            {headline}
          </Heading>
          <Text variant="body-lg" className="mt-4">
            {supportingCopy}
          </Text>

          {ctaExternal ? (
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(ctaClassName, "mt-8")}
            >
              {ctaContent}
            </a>
          ) : (
            <a href={ctaHref} className={cn(ctaClassName, "mt-8")}>
              {ctaContent}
            </a>
          )}
        </div>
      </ExecutiveCard>

      <ToolLandingFooter />
    </ToolLandingShell>
  );
}
