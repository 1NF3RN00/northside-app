"use client";

/**
 * Personality Page — AI voice training workspace
 *
 * Purpose: Train the Brain to communicate with operational form systems.
 * Related: FileUpload, Textarea, FormField, ExecutiveCard, ToneMemoryArchive, StyleProfileView
 */

import { useEffect, useMemo, useState } from "react";
import { Save } from "lucide-react";

import { StyleProfileView, ToneMemoryArchive } from "@/components/ai";
import { CardGrid, CardMetric, ExecutiveCard, StructuredCard } from "@/components/cards";
import {
  FileUpload,
  FormField,
  FormSection,
} from "@/components/forms";
import { MobileWorkspaceLayout } from "@/components/mobile";
import { NavBackButton } from "@/components/navigation";
import {
  Badge,
  Button,
  Heading,
  Input,
  Label,
  Text,
  Textarea,
} from "@/components/ui";
import type { VoiceStyleProfile } from "@/lib/ai/styleAnalysis/voiceProfileTypes";
import {
  countWordsFromToneMemory,
  formatPersonalityStorageError,
  getProfileConfidence,
  loadPersonalityData,
  saveToneMemory,
  saveVoiceProfile,
} from "@/lib/ai/personalityStorage";
import {
  createToneMemoryEntry,
  type ToneMemoryEntry,
} from "@/lib/ai/toneMemory";
import { supabase } from "../../../lib/supabase";

export default function PersonalityDashboard() {
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [files, setFiles] = useState<File[]>([]);
  const [pastedWriting, setPastedWriting] = useState("");
  const [entryName, setEntryName] = useState("");
  const [toneMemory, setToneMemory] = useState<ToneMemoryEntry[]>([]);
  const [isTraining, setIsTraining] = useState(false);
  const [trainingComplete, setTrainingComplete] = useState(false);
  const [styleProfile, setStyleProfile] = useState<VoiceStyleProfile | null>(null);
  const [personalityUpdatedAt, setPersonalityUpdatedAt] = useState<string | null>(
    null,
  );
  const [sourceCount, setSourceCount] = useState(0);
  const [wordCount, setWordCount] = useState(0);
  const [confidence, setConfidence] = useState(0);

  useEffect(() => {
    async function loadSavedPersonality() {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      if (!user) {
        setLoading(false);
        return;
      }

      setUserId(user.id);

      try {
        const data = await loadPersonalityData(user.id);

        setToneMemory(data.toneMemory);
        setStyleProfile(data.styleProfile);
        setPersonalityUpdatedAt(data.personalityUpdatedAt);
        setSourceCount(data.personalitySourceCount);
        setTrainingComplete(Boolean(data.styleProfile || data.personalityProfile));

        const words = data.styleProfile
          ? data.styleProfile.profileMetadata.sampleSize.totalWords
          : countWordsFromToneMemory(data.toneMemory);

        setWordCount(words);
        setConfidence(
          data.styleProfile
            ? getProfileConfidence(data.styleProfile)
            : 0,
        );
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadSavedPersonality();
  }, []);

  const writingSampleCount = useMemo(
    () => files.length + toneMemory.length + (pastedWriting.trim() ? 1 : 0),
    [files.length, toneMemory.length, pastedWriting],
  );

  async function persistToneMemory(entries: ToneMemoryEntry[]) {
    if (!userId) return;

    try {
      await saveToneMemory(userId, entries);
    } catch (error) {
      console.error(error);
      alert("Failed to save Tone Memory.");
      throw error;
    }
  }

  async function collectWritingSamples() {
    const extractedText: string[] = [];

    for (const file of files) {
      const text = await file.text();
      extractedText.push(text);
    }

    if (pastedWriting.trim()) {
      extractedText.push(pastedWriting);
    }

    for (const entry of toneMemory) {
      extractedText.push(entry.content);
    }

    return extractedText;
  }

  async function handleAnalyze() {
    if (!userId) return;

    try {
      setIsTraining(true);

      const extractedText = await collectWritingSamples();

      const response = await fetch("/api/analyze-style", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          writingSamples: extractedText,
          existingProfile: styleProfile,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error("Analysis failed.");
      }

      const profile = data.styleProfile as VoiceStyleProfile;
      const sampleCount = extractedText.length;
      const updatedAt = await saveVoiceProfile(userId, profile, sampleCount);

      setStyleProfile(profile);
      setPersonalityUpdatedAt(updatedAt);
      setSourceCount(sampleCount);
      setWordCount(profile.profileMetadata.sampleSize.totalWords);
      setConfidence(profile.profileMetadata.confidenceScore);
      setTrainingComplete(true);
    } catch (err) {
      console.error(err);
      alert(formatPersonalityStorageError(err));
    } finally {
      setIsTraining(false);
    }
  }

  async function handleSaveToMemory() {
    const trimmedContent = pastedWriting.trim();

    if (!trimmedContent) {
      alert("Paste some writing before saving to Tone Memory.");
      return;
    }

    const entry = createToneMemoryEntry(
      entryName,
      trimmedContent,
      toneMemory.length,
    );
    const nextEntries = [entry, ...toneMemory];

    try {
      await persistToneMemory(nextEntries);
      setToneMemory(nextEntries);
      setPastedWriting("");
      setEntryName("");
    } catch {
      // Error already surfaced in persistToneMemory.
    }
  }

  async function handleRenameMemoryEntry(id: string, name: string) {
    const nextEntries = toneMemory.map((entry) =>
      entry.id === id ? { ...entry, name } : entry,
    );

    setToneMemory(nextEntries);

    try {
      await persistToneMemory(nextEntries);
    } catch {
      setToneMemory(toneMemory);
    }
  }

  async function handleDeleteMemoryEntry(id: string) {
    const nextEntries = toneMemory.filter((entry) => entry.id !== id);

    setToneMemory(nextEntries);

    try {
      await persistToneMemory(nextEntries);
    } catch {
      setToneMemory(toneMemory);
    }
  }

  function clearUploads() {
    setFiles([]);
    setPastedWriting("");
    setEntryName("");
  }

  const canSaveToMemory = pastedWriting.trim().length > 0;
  const canAnalyze =
    files.length > 0 ||
    pastedWriting.trim().length > 0 ||
    toneMemory.length > 0;

  if (loading) {
    return (
      <MobileWorkspaceLayout>
        <Text variant="body">Loading voice profile...</Text>
      </MobileWorkspaceLayout>
    );
  }

  return (
    <MobileWorkspaceLayout>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <Label>Voice Profile</Label>
          <Heading level="hero" as="h1" className="mt-3 text-4xl sm:text-hero">
            Voice Training
          </Heading>
          <Text variant="body-lg" className="layout-prose mt-4">
            Upload writing samples to build a structured voice profile. Local
            analysis runs first, then AI refines the generation rules.
          </Text>
          {personalityUpdatedAt && (
            <Text variant="caption" className="mt-3 text-muted-subtle">
              Last trained{" "}
              {new Date(personalityUpdatedAt).toLocaleString(undefined, {
                dateStyle: "medium",
                timeStyle: "short",
              })}
              {sourceCount > 0 ? ` from ${sourceCount} samples` : ""}
            </Text>
          )}
        </div>

        <div className="flex items-center gap-4">
          <Badge variant={trainingComplete ? "success" : "default"}>
            {trainingComplete ? "Profile Active" : "Awaiting Samples"}
          </Badge>
          <NavBackButton label="Brain" to="/dashboard/brain" />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-form-gap-lg lg:grid-cols-3">
        <ExecutiveCard padding="lg" className="lg:col-span-2">
          <FormSection
            title="Upload Writing Samples"
            description="Upload TXT files or paste emails, proposals, messages, or writing samples."
            tier="primary"
          >
            <FileUpload
              files={files}
              onFilesChange={setFiles}
              accept=".txt"
              label="Drop Files Here"
              hint="or click to browse — TXT files supported"
            />

            <FormField
              label="Paste Writing Samples"
              htmlFor="writing-samples"
              hint="Emails, proposals, messages, or any representative writing."
            >
              <Textarea
                id="writing-samples"
                value={pastedWriting}
                onChange={(e) => setPastedWriting(e.target.value)}
                placeholder="Paste emails, proposals, messages, or writing samples here..."
                variant="operational"
                className="min-h-[192px] resize-none"
              />
            </FormField>

            <FormField
              label="Sample Name"
              htmlFor="tone-memory-name"
              hint="Optional. Name this sample before saving it to Tone Memory."
            >
              <Input
                id="tone-memory-name"
                value={entryName}
                onChange={(e) => setEntryName(e.target.value)}
                placeholder="Client follow-up email, proposal intro..."
                variant="operational"
              />
            </FormField>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                variant="secondary"
                onClick={handleSaveToMemory}
                disabled={!canSaveToMemory}
              >
                <Save size={18} />
                Save to Memory
              </Button>
              <Button
                onClick={handleAnalyze}
                disabled={isTraining || !canAnalyze}
              >
                {isTraining
                  ? "Analyzing Style..."
                  : trainingComplete
                    ? "Retrain Voice"
                    : "Analyze My Style"}
              </Button>
              <Button variant="secondary" onClick={clearUploads}>
                Clear Uploads
              </Button>
            </div>
          </FormSection>
        </ExecutiveCard>

        <div className="space-y-form-gap-lg">
          <StructuredCard padding="md">
            <Label tone="muted">Analysis Stats</Label>
            <CardGrid layout="stack" className="mt-4">
              <CardMetric label="Writing Samples" value={writingSampleCount} />
              <CardMetric label="Words Analyzed" value={wordCount.toLocaleString()} />
              <CardMetric label="Profile Confidence" value={`${confidence}%`} />
            </CardGrid>
          </StructuredCard>

          <StructuredCard padding="md">
            <Label tone="muted">How It Works</Label>
            <Text variant="body" className="mt-4 leading-7 text-muted">
              Step 1: Local code extracts metrics, vocabulary, and phrase
              patterns. Step 2: AI reviews the structured data and builds email
              generation rules — without re-processing your full corpus.
            </Text>
          </StructuredCard>
        </div>
      </div>

      <ExecutiveCard padding="lg">
        <ToneMemoryArchive
          entries={toneMemory}
          onRename={handleRenameMemoryEntry}
          onDelete={handleDeleteMemoryEntry}
        />
      </ExecutiveCard>

      {styleProfile ? (
        <StyleProfileView profile={styleProfile} />
      ) : (
        <ExecutiveCard padding="lg">
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Heading level="title" as="h2">
              No voice profile yet
            </Heading>
            <Text variant="body" className="mt-3 max-w-md text-muted">
              Upload writing samples and run Analyze My Style. Your structured
              profile — metrics, embeddings, generation rules, and examples —
              will appear here.
            </Text>
            <Button
              className="mt-6"
              onClick={handleAnalyze}
              disabled={!canAnalyze || isTraining}
            >
              {isTraining ? "Analyzing..." : "Analyze My Style"}
            </Button>
          </div>
        </ExecutiveCard>
      )}
    </MobileWorkspaceLayout>
  );
}
