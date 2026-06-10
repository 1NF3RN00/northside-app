import { NextResponse } from "next/server";

import { inferStyleSections } from "@/lib/ai/styleAnalysis/aiInference";
import { analyzeStyle } from "@/lib/ai/styleAnalysis/analyzeStyle";
import {
  buildDeterministicProfile,
  getVoiceSummary,
  mergeVoiceProfile,
} from "@/lib/ai/styleAnalysis/buildVoiceProfile";
import type { VoiceStyleProfile } from "@/lib/ai/styleAnalysis/voiceProfileTypes";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { writingSamples, existingProfile } = body as {
      writingSamples: string[];
      existingProfile?: VoiceStyleProfile | null;
    };

    if (!Array.isArray(writingSamples) || writingSamples.length === 0) {
      return NextResponse.json(
        { success: false, error: "writingSamples required" },
        { status: 400 },
      );
    }

    const samples = writingSamples
      .map((sample) => sample.trim())
      .filter(Boolean);

    if (samples.length === 0) {
      return NextResponse.json(
        { success: false, error: "writingSamples required" },
        { status: 400 },
      );
    }

    const styleAnalysis = analyzeStyle(samples);
    const deterministic = buildDeterministicProfile(samples, styleAnalysis, {
      profileId: existingProfile?.profileMetadata.profileId,
      createdAt: existingProfile?.profileMetadata.createdAt,
    });

    const aiSections = await inferStyleSections(deterministic);
    const styleProfile = mergeVoiceProfile(deterministic, aiSections);
    const personalityProfile = getVoiceSummary(styleProfile);

    return NextResponse.json({
      success: true,
      styleProfile,
      personalityProfile,
      styleAnalysis,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
      },
      {
        status: 500,
      },
    );
  }
}
