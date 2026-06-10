"use client";

/**
 * StyleProfileView — Rich display for structured voice style profiles
 */

import { useMemo, useState } from "react";
import {
  Brain,
  ChevronDown,
  Mail,
  MessageSquare,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";

import { CardGrid, CardMetric, ExecutiveCard, GlassCard, StructuredCard } from "@/components/cards";
import { Badge, Heading, Label, Text } from "@/components/ui";
import type { VoiceStyleProfile } from "@/lib/ai/styleAnalysis/voiceProfileTypes";
import { cn } from "@/lib/utils";

export interface StyleProfileViewProps {
  profile: VoiceStyleProfile;
  className?: string;
}

function ScoreBar({
  label,
  value,
  confidence,
}: {
  label: string;
  value: number;
  confidence?: number;
}) {
  const percent = Math.round(value * 100);

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <Text variant="caption" className="capitalize text-muted">
          {label.replace(/([A-Z])/g, " $1").trim()}
        </Text>
        <div className="flex items-center gap-2">
          <Text variant="caption" className="font-medium tabular-nums">
            {percent}%
          </Text>
          {confidence !== undefined && (
            <Text variant="caption" className="text-muted-subtle tabular-nums">
              ±{Math.round(confidence * 100)}
            </Text>
          )}
        </div>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-glass-subtle">
        <div
          className="h-full rounded-full bg-accent transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

function EmbeddingBar({ label, value }: { label: string; value: number }) {
  const percent = Math.round(value * 100);

  return (
    <div className="flex items-center gap-3">
      <Text variant="caption" className="w-28 shrink-0 capitalize text-muted-subtle">
        {label.replace(/([A-Z])/g, " $1").trim()}
      </Text>
      <div className="h-1 flex-1 overflow-hidden rounded-full bg-glass-subtle">
        <div
          className="h-full rounded-full bg-accent/80"
          style={{ width: `${percent}%` }}
        />
      </div>
      <Text variant="caption" className="w-8 text-right tabular-nums text-muted">
        {percent}
      </Text>
    </div>
  );
}

function TagList({ items, variant = "default" }: { items: string[]; variant?: "default" | "accent" | "warning" }) {
  if (items.length === 0) {
    return <Text variant="caption" className="text-muted-subtle">None detected</Text>;
  }

  const variantClass =
    variant === "accent"
      ? "border-accent-border bg-accent-surface text-accent-muted"
      : variant === "warning"
        ? "border-yellow-500/30 bg-warning-surface text-yellow-200"
        : "border-glass-border bg-glass-subtle text-foreground";

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className={cn(
            "rounded-full border px-2.5 py-1 text-caption",
            variantClass,
          )}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function CollapsibleSection({
  title,
  description,
  defaultOpen = true,
  children,
}: {
  title: string;
  description?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <ExecutiveCard padding="lg" className="overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className="flex w-full items-start justify-between gap-4 text-left"
      >
        <div>
          <Label tone="muted">{title}</Label>
          {description && (
            <Text variant="body" className="mt-1 text-muted">
              {description}
            </Text>
          )}
        </div>
        <ChevronDown
          size={18}
          className={cn(
            "mt-1 shrink-0 text-muted transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open && <div className="mt-6 space-y-4">{children}</div>}
    </ExecutiveCard>
  );
}

function BehaviorToggle({
  label,
  active,
}: {
  label: string;
  active: boolean;
}) {
  return (
    <div
      className={cn(
        "flex items-center justify-between rounded-md border px-3 py-2.5",
        active
          ? "border-accent-border bg-accent-surface/40"
          : "border-glass-border bg-glass-subtle/40",
      )}
    >
      <Text variant="caption">{label}</Text>
      <Badge variant={active ? "accent" : "default"}>
        {active ? "Yes" : "No"}
      </Badge>
    </div>
  );
}

export function StyleProfileView({ profile, className }: StyleProfileViewProps) {
  const {
    profileMetadata,
    styleInference,
    emailGenerationProfile,
    styleEmbeddings,
    wordAnalysis,
    rawMetrics,
    fewShotExamples,
    generationPromptData,
  } = profile;

  const communicationEntries = useMemo(
    () =>
      Object.entries(styleInference.communicationStyle) as Array<
        [string, { value: number; confidence: number }]
      >,
    [styleInference.communicationStyle],
  );

  const embeddingEntries = useMemo(
    () =>
      Object.entries(styleEmbeddings).sort((a, b) => b[1] - a[1]) as Array<
        [string, number]
      >,
    [styleEmbeddings],
  );

  const psychEntries = useMemo(
    () => Object.entries(styleInference.psychologicalSignals),
    [styleInference.psychologicalSignals],
  );

  const behaviors = emailGenerationProfile.styleBehaviors;

  return (
    <div className={cn("space-y-form-gap-lg", className)}>
      <ExecutiveCard padding="lg" className="relative overflow-hidden">
        <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="accent">
                {emailGenerationProfile.coreIdentity.writingArchetype}
              </Badge>
              <Badge variant="success">
                {profileMetadata.confidenceScore}% confidence
              </Badge>
              <Badge variant="default">
                v{profileMetadata.analysisVersion}
              </Badge>
            </div>
            <Heading level="hero" as="h2" className="text-3xl sm:text-hero">
              {styleInference.tone.primary} voice
            </Heading>
            <Text variant="body-lg" className="layout-prose text-muted">
              {emailGenerationProfile.coreIdentity.overallVoiceDescription}
            </Text>
            {styleInference.tone.secondary.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {styleInference.tone.secondary.map((tone) => (
                  <Badge key={tone} variant="default">
                    {tone}
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <CardGrid layout="stack" className="w-full lg:w-72">
            <CardMetric
              label="Words Analyzed"
              value={profileMetadata.sampleSize.totalWords.toLocaleString()}
            />
            <CardMetric
              label="Sentences"
              value={profileMetadata.sampleSize.totalSentences.toLocaleString()}
            />
            <CardMetric
              label="Avg Sentence"
              value={`${rawMetrics.sentenceMetrics.averageSentenceLength} words`}
            />
          </CardGrid>
        </div>
      </ExecutiveCard>

      <div className="grid grid-cols-1 gap-form-gap-lg xl:grid-cols-2">
        <StructuredCard padding="lg">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-md border border-accent-border bg-accent-surface">
              <Sparkles size={16} className="text-accent-muted" />
            </div>
            <div>
              <Label tone="muted">Style Embeddings</Label>
              <Heading level="title" as="h3" className="mt-1 text-body font-bold">
                Voice dimensions
              </Heading>
            </div>
          </div>
          <div className="space-y-3">
            {embeddingEntries.map(([label, value]) => (
              <EmbeddingBar key={label} label={label} value={value} />
            ))}
          </div>
        </StructuredCard>

        <StructuredCard padding="lg">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-md border border-accent-border bg-accent-surface">
              <MessageSquare size={16} className="text-accent-muted" />
            </div>
            <div>
              <Label tone="muted">Communication Style</Label>
              <Heading level="title" as="h3" className="mt-1 text-body font-bold">
                How you communicate
              </Heading>
            </div>
          </div>
          <div className="space-y-4">
            {communicationEntries.map(([key, dim]) => (
              <ScoreBar
                key={key}
                label={key}
                value={dim.value}
                confidence={dim.confidence}
              />
            ))}
          </div>
        </StructuredCard>
      </div>

      <div className="grid grid-cols-1 gap-form-gap-lg lg:grid-cols-3">
        <GlassCard padding="md">
          <Label tone="muted">Cadence</Label>
          <div className="mt-4 space-y-3">
            {Object.entries(styleInference.cadenceProfile).map(([key, value]) => (
              <div key={key}>
                <Text variant="caption" className="capitalize text-muted-subtle">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </Text>
                <Text variant="body" className="mt-0.5 text-sm">
                  {value}
                </Text>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard padding="md">
          <Label tone="muted">Language Behavior</Label>
          <div className="mt-4 space-y-3">
            {Object.entries(styleInference.languageBehavior).map(([key, value]) => (
              <div key={key}>
                <Text variant="caption" className="capitalize text-muted-subtle">
                  {key.replace(/([A-Z])/g, " $1").trim()}
                </Text>
                <Text variant="body" className="mt-0.5 text-sm">
                  {value}
                </Text>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard padding="md">
          <Label tone="muted">Psychological Signals</Label>
          <div className="mt-4 space-y-3">
            {psychEntries.map(([key, value]) => (
              <ScoreBar key={key} label={key} value={value} />
            ))}
          </div>
        </GlassCard>
      </div>

      <ExecutiveCard padding="lg">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex size-9 items-center justify-center rounded-md border border-accent-border bg-accent-surface">
            <Mail size={16} className="text-accent-muted" />
          </div>
          <div>
            <Label tone="muted">Email Generation Profile</Label>
            <Heading level="title" as="h3" className="mt-1 text-body font-bold">
              How AI should write for you
            </Heading>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-form-gap-lg lg:grid-cols-2">
          <div className="space-y-4">
            <div>
              <Label tone="muted" size="sm">Generation Targets</Label>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {Object.entries(emailGenerationProfile.generationTargets).map(
                  ([key, value]) => (
                    <div
                      key={key}
                      className="rounded-md border border-glass-border bg-glass-subtle/50 px-3 py-2.5"
                    >
                      <Text variant="caption" className="capitalize text-muted-subtle">
                        {key.replace(/([A-Z])/g, " $1").replace(/^target /, "").trim()}
                      </Text>
                      <Text variant="body" className="mt-1 text-sm font-medium">
                        {value}
                      </Text>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div>
              <Label tone="muted" size="sm">Email Structure</Label>
              <div className="mt-3 space-y-2">
                {Object.entries(emailGenerationProfile.emailStructure).map(
                  ([key, value]) => (
                    <div
                      key={key}
                      className="flex items-start justify-between gap-4 border-b border-glass-border/60 pb-2 last:border-0"
                    >
                      <Text variant="caption" className="capitalize text-muted-subtle">
                        {key.replace(/([A-Z])/g, " $1").trim()}
                      </Text>
                      <Text variant="body" className="text-right text-sm">
                        {value}
                      </Text>
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <Label tone="muted" size="sm">Style Behaviors</Label>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {Object.entries(behaviors).map(([key, active]) => (
                  <BehaviorToggle
                    key={key}
                    label={key
                      .replace(/^uses/, "")
                      .replace(/([A-Z])/g, " $1")
                      .trim()}
                    active={active}
                  />
                ))}
              </div>
            </div>

            <div>
              <Label tone="muted" size="sm">Preferred Language</Label>
              <div className="mt-3 space-y-3">
                <div>
                  <Text variant="caption" className="text-muted-subtle">Signature words</Text>
                  <div className="mt-2">
                    <TagList
                      items={emailGenerationProfile.preferredLanguage.signatureWords}
                      variant="accent"
                    />
                  </div>
                </div>
                <div>
                  <Text variant="caption" className="text-muted-subtle">Signature phrases</Text>
                  <div className="mt-2">
                    <TagList
                      items={emailGenerationProfile.preferredLanguage.signaturePhrases}
                      variant="accent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ExecutiveCard>

      <div className="grid grid-cols-1 gap-form-gap-lg lg:grid-cols-2">
        <StructuredCard padding="lg">
          <div className="mb-4 flex items-center gap-3">
            <Target size={16} className="text-accent-muted" />
            <Label tone="muted">Generation Rules</Label>
          </div>
          <div className="space-y-4">
            {(
              [
                ["mustInclude", "Must include", "accent"],
                ["stronglyPrefer", "Strongly prefer", "accent"],
                ["prefer", "Prefer", "default"],
                ["avoid", "Avoid", "warning"],
                ["stronglyAvoid", "Strongly avoid", "warning"],
                ["neverDo", "Never do", "warning"],
              ] as const
            ).map(([key, label, variant]) => {
              const items =
                emailGenerationProfile.generationRules[
                  key as keyof typeof emailGenerationProfile.generationRules
                ];
              if (items.length === 0) return null;
              return (
                <div key={key}>
                  <Text variant="caption" className="text-muted-subtle">
                    {label}
                  </Text>
                  <div className="mt-2">
                    <TagList items={items} variant={variant} />
                  </div>
                </div>
              );
            })}
          </div>
        </StructuredCard>

        <StructuredCard padding="lg">
          <div className="mb-4 flex items-center gap-3">
            <Zap size={16} className="text-yellow-300" />
            <Label tone="muted">Avoid Patterns</Label>
          </div>
          <div className="space-y-4">
            {Object.entries(emailGenerationProfile.avoidPatterns).map(
              ([key, items]) =>
                items.length > 0 ? (
                  <div key={key}>
                    <Text variant="caption" className="capitalize text-muted-subtle">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </Text>
                    <div className="mt-2">
                      <TagList items={items} variant="warning" />
                    </div>
                  </div>
                ) : null,
            )}
          </div>
        </StructuredCard>
      </div>

      <ExecutiveCard padding="lg">
        <div className="mb-5 flex items-center gap-3">
          <Brain size={16} className="text-accent-muted" />
          <div>
            <Label tone="muted">Vocabulary & Phrases</Label>
            <Heading level="title" as="h3" className="mt-1 text-body font-bold">
              Detected language patterns
            </Heading>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-form-gap-lg md:grid-cols-2 xl:grid-cols-3">
          {(
            [
              ["signatureVocabulary", "Signature vocabulary"],
              ["conversationalMarkers", "Conversational markers"],
              ["emotionalAmplifiers", "Emotional amplifiers"],
              ["transitionalLogic", "Transitions"],
              ["persuasiveLanguage", "Persuasive language"],
              ["analyticalLanguage", "Analytical language"],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <Text variant="caption" className="text-muted-subtle">
                {label}
              </Text>
              <div className="mt-2">
                <TagList
                  items={wordAnalysis.categorizedVocabulary[key]}
                  variant={key === "signatureVocabulary" ? "accent" : "default"}
                />
              </div>
            </div>
          ))}
        </div>

        {wordAnalysis.phrasePatterns.signaturePhrases.length > 0 && (
          <div className="mt-6 border-t border-glass-border pt-6">
            <Text variant="caption" className="text-muted-subtle">
              Top signature phrases
            </Text>
            <div className="mt-3 flex flex-wrap gap-2">
              {wordAnalysis.phrasePatterns.signaturePhrases.slice(0, 10).map((entry) => (
                <span
                  key={entry.phrase}
                  className="rounded-md border border-glass-border bg-glass-subtle px-3 py-1.5 text-body-sm"
                >
                  &ldquo;{entry.phrase}&rdquo;
                  <span className="ml-2 text-caption text-muted-subtle">×{entry.count}</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </ExecutiveCard>

      {fewShotExamples.highSignalSentences.length > 0 && (
        <ExecutiveCard padding="lg">
          <Label tone="muted">High-Signal Sentences</Label>
          <Text variant="body" className="mt-2 text-muted">
            Representative sentences the AI uses to capture your voice texture.
          </Text>
          <div className="mt-5 space-y-3">
            {fewShotExamples.highSignalSentences.map((sentence) => (
              <blockquote
                key={sentence}
                className="border-l-2 border-accent-border pl-4 text-body-sm leading-7 text-foreground/90"
              >
                {sentence}
              </blockquote>
            ))}
          </div>
        </ExecutiveCard>
      )}

      <CollapsibleSection
        title="Generation Prompt Data"
        description="Directives injected into downstream AI tools"
        defaultOpen={false}
      >
        <div className="grid grid-cols-1 gap-form-gap-lg md:grid-cols-2">
          {(
            [
              ["systemPromptDirectives", "System directives"],
              ["voiceConstraints", "Voice constraints"],
              ["styleInstructions", "Style instructions"],
              ["negativeInstructions", "Negative instructions"],
            ] as const
          ).map(([key, label]) => (
            <div key={key}>
              <Text variant="caption" className="text-muted-subtle">
                {label}
              </Text>
              <ul className="mt-2 space-y-2">
                {generationPromptData[key].map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-glass-border bg-glass-subtle/40 px-3 py-2 text-body-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      <CollapsibleSection
        title="Raw Metrics"
        description="Deterministic analysis computed before AI inference"
        defaultOpen={false}
      >
        <div className="grid grid-cols-1 gap-form-gap-lg md:grid-cols-2 xl:grid-cols-3">
          <GlassCard padding="md">
            <Label tone="muted" size="sm">Sentence Metrics</Label>
            <div className="mt-3 space-y-2 text-body-sm">
              <div className="flex justify-between">
                <span className="text-muted">Average length</span>
                <span>{rawMetrics.sentenceMetrics.averageSentenceLength}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Fragment rate</span>
                <span>{Math.round(rawMetrics.sentenceMetrics.fragmentSentenceRate * 100)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Run-on likelihood</span>
                <span>{Math.round(rawMetrics.sentenceMetrics.runOnSentenceLikelihood * 100)}%</span>
              </div>
            </div>
          </GlassCard>
          <GlassCard padding="md">
            <Label tone="muted" size="sm">Word Metrics</Label>
            <div className="mt-3 space-y-2 text-body-sm">
              <div className="flex justify-between">
                <span className="text-muted">Vocabulary diversity</span>
                <span>{Math.round(rawMetrics.wordMetrics.vocabularyDiversity * 100)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Rare word density</span>
                <span>{Math.round(rawMetrics.wordMetrics.rareWordDensity * 100)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Contractions</span>
                <span>{Math.round(rawMetrics.wordMetrics.contractionFrequency * 1000) / 10}‰</span>
              </div>
            </div>
          </GlassCard>
          <GlassCard padding="md">
            <Label tone="muted" size="sm">Punctuation</Label>
            <div className="mt-3 space-y-2 text-body-sm">
              <div className="flex justify-between">
                <span className="text-muted">Exclamations / 10 sent.</span>
                <span>{rawMetrics.punctuationMetrics.exclamationPer10Sentences}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Questions / 10 sent.</span>
                <span>{rawMetrics.punctuationMetrics.questionPer10Sentences}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Comma:period ratio</span>
                <span>{rawMetrics.punctuationMetrics.commaToPeriodRatio}</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </CollapsibleSection>
    </div>
  );
}
