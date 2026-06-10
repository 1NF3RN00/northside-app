import { supabase } from "@/lib/supabase";

import type { VoiceStyleProfile } from "@/lib/ai/styleAnalysis/voiceProfileTypes";
import {
  loadToneMemoryFromStorage,
  saveToneMemoryToStorage,
  type ToneMemoryEntry,
} from "@/lib/ai/toneMemory";
import { getVoiceSummary } from "@/lib/ai/styleAnalysis/buildVoiceProfile";

export interface PersonalityData {
  personalityProfile: string;
  personalityUpdatedAt: string | null;
  personalitySourceCount: number;
  styleProfile: VoiceStyleProfile | null;
  toneMemory: ToneMemoryEntry[];
}

const EMPTY_PERSONALITY: PersonalityData = {
  personalityProfile: "",
  personalityUpdatedAt: null,
  personalitySourceCount: 0,
  styleProfile: null,
  toneMemory: [],
};

function parseStyleProfile(value: unknown): VoiceStyleProfile | null {
  if (!value || typeof value !== "object") return null;
  const profile = value as VoiceStyleProfile;
  if (!profile.profileMetadata || !profile.emailGenerationProfile) return null;
  return profile;
}

function isMissingColumnError(
  error: { code?: string; message?: string },
  column: string,
) {
  return (
    error.code === "PGRST204" &&
    typeof error.message === "string" &&
    error.message.includes(`'${column}'`)
  );
}

export const STYLE_PROFILE_MIGRATION_HINT =
  "Run supabase/migrations/20260527150000_style_profile.sql in the Supabase SQL Editor (adds businesses.style_profile).";

export function formatPersonalityStorageError(error: unknown): string {
  if (
    error &&
    typeof error === "object" &&
    "code" in error &&
    isMissingColumnError(error as { code?: string; message?: string }, "style_profile")
  ) {
    return `Voice profile could not be saved: the database is missing the style_profile column. ${STYLE_PROFILE_MIGRATION_HINT}`;
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Training failed. Please try again.";
}

export async function loadPersonalityData(
  userId: string,
): Promise<PersonalityData> {
  const toneMemory = loadToneMemoryFromStorage(userId);

  const fullSelect =
    "personality_profile, personality_updated_at, personality_source_count, style_profile";
  let { data, error } = await supabase
    .from("businesses")
    .select(fullSelect)
    .eq("user_id", userId)
    .maybeSingle();

  if (error && isMissingColumnError(error, "style_profile")) {
    ({ data, error } = await supabase
      .from("businesses")
      .select(
        "personality_profile, personality_updated_at, personality_source_count",
      )
      .eq("user_id", userId)
      .maybeSingle());
  }

  if (error) {
    console.error("[personality] Failed to load business profile:", error);
    return { ...EMPTY_PERSONALITY, toneMemory };
  }

  const styleProfile = parseStyleProfile(data?.style_profile);

  return {
    personalityProfile: data?.personality_profile || "",
    personalityUpdatedAt: data?.personality_updated_at || null,
    personalitySourceCount: data?.personality_source_count ?? 0,
    styleProfile,
    toneMemory,
  };
}

export async function saveToneMemory(
  userId: string,
  entries: ToneMemoryEntry[],
) {
  saveToneMemoryToStorage(userId, entries);
}

export async function savePersonalityProfile(
  userId: string,
  personalityProfile: string,
  sourceCount: number,
) {
  const now = new Date().toISOString();

  const { error } = await supabase
    .from("businesses")
    .update({
      personality_profile: personalityProfile,
      personality_updated_at: now,
      personality_source_count: sourceCount,
      updated_at: now,
    })
    .eq("user_id", userId);

  if (error) {
    throw error;
  }

  return now;
}

export async function saveVoiceProfile(
  userId: string,
  styleProfile: VoiceStyleProfile,
  sourceCount: number,
) {
  const now = new Date().toISOString();
  const summary = getVoiceSummary(styleProfile);

  const { error } = await supabase
    .from("businesses")
    .update({
      style_profile: styleProfile,
      personality_profile: summary,
      personality_updated_at: now,
      personality_source_count: sourceCount,
      updated_at: now,
    })
    .eq("user_id", userId);

  if (error) {
    if (isMissingColumnError(error, "style_profile")) {
      throw new Error(STYLE_PROFILE_MIGRATION_HINT);
    }
    throw error;
  }

  return now;
}

export function countWordsFromToneMemory(entries: ToneMemoryEntry[]) {
  return entries
    .flatMap((entry) => entry.content.split(/\s+/))
    .filter(Boolean).length;
}

export function estimateVoiceConfidence(wordCount: number) {
  return Math.min(98, Math.max(10, Math.floor(wordCount / 500)));
}

export function getProfileConfidence(styleProfile: VoiceStyleProfile | null) {
  if (!styleProfile) return 0;
  return styleProfile.profileMetadata.confidenceScore;
}
