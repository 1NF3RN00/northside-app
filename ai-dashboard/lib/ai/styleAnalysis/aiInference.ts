import OpenAI from "openai";

import type { DeterministicProfileSections } from "./voiceProfileTypes";
import type { AiInferenceSections, VoiceStyleProfile } from "./voiceProfileTypes";
import { buildAiReviewPayload } from "./buildVoiceProfile";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const AI_INFERENCE_SYSTEM_PROMPT = `You are a forensic writing-style inference engine. You receive PRE-COMPUTED linguistic metrics and must produce structured JSON for voice cloning and email generation.

Rules:
- Base all inferences on the supplied metrics and examples. Do not invent traits absent from the data.
- Use short, actionable phrases (not paragraphs).
- All numeric scores must be 0-1 decimals.
- communicationStyle dimensions need both value and confidence (0-1).
- styleBehaviors booleans must reflect actual metric thresholds from the data.
- generationRules must be practical for downstream email AI.
- Return ONLY valid JSON matching the schema below. No markdown, no commentary.

Required JSON schema:
{
  "styleInference": {
    "tone": { "primary": string, "secondary": string[], "confidence": number },
    "communicationStyle": {
      "directness": { "value": number, "confidence": number },
      "assertiveness": { "value": number, "confidence": number },
      "warmth": { "value": number, "confidence": number },
      "socialEnergy": { "value": number, "confidence": number },
      "humorLikelihood": { "value": number, "confidence": number },
      "storytellingTendency": { "value": number, "confidence": number },
      "analyticalDepth": { "value": number, "confidence": number },
      "persuasiveness": { "value": number, "confidence": number }
    },
    "cadenceProfile": {
      "rhythmStyle": string,
      "flowStyle": string,
      "sentenceVariation": string,
      "fragmentUsage": string,
      "pauseBehavior": string,
      "conversationPacing": string
    },
    "languageBehavior": {
      "formalityLevel": string,
      "vocabularyComplexity": string,
      "contractionPreference": string,
      "emphasisStyle": string,
      "transitionStyle": string,
      "emotionalExpressionStyle": string,
      "questionUsageStyle": string,
      "responseStyle": string
    },
    "psychologicalSignals": {
      "certaintyLevel": number,
      "optimismLevel": number,
      "skepticismLevel": number,
      "enthusiasmLevel": number,
      "curiosityLevel": number,
      "emotionalControl": number
    }
  },
  "emailGenerationProfile": {
    "coreIdentity": {
      "writingArchetype": string,
      "overallVoiceDescription": string,
      "voiceSummary": string
    },
    "generationTargets": {
      "targetSentenceLength": string,
      "targetParagraphLength": string,
      "targetEnergyLevel": string,
      "targetFormality": string,
      "targetDirectness": string,
      "targetPersuasiveness": string
    },
    "emailStructure": {
      "greetingStyle": string,
      "openingStyle": string,
      "bodyFlowStyle": string,
      "transitionBehavior": string,
      "ctaStyle": string,
      "closingStyle": string,
      "signoffStyle": string
    },
    "generationRules": {
      "mustInclude": string[],
      "stronglyPrefer": string[],
      "prefer": string[],
      "neutral": string[],
      "avoid": string[],
      "stronglyAvoid": string[],
      "neverDo": string[]
    },
    "styleBehaviors": {
      "usesSentenceFragments": boolean,
      "usesRhetoricalQuestions": boolean,
      "usesEmotionalAmplifiers": boolean,
      "usesConversationalTransitions": boolean,
      "usesParentheticalThoughts": boolean,
      "usesDashesFrequently": boolean,
      "usesEllipses": boolean,
      "usesCapitalizedEmphasis": boolean,
      "usesShortPunchySentences": boolean,
      "usesLongAnalyticalSentences": boolean
    },
    "preferredLanguage": {
      "favoriteTransitions": string[],
      "favoriteModifiers": string[],
      "favoriteOpeners": string[],
      "favoriteClosers": string[],
      "signatureWords": string[],
      "signaturePhrases": string[],
      "commonPersuasivePatterns": string[]
    },
    "avoidPatterns": {
      "dislikedCorporatePhrases": string[],
      "unnaturalPatterns": string[],
      "roboticIndicators": string[],
      "overusedWords": string[]
    }
  },
  "generationPromptData": {
    "systemPromptDirectives": string[],
    "voiceConstraints": string[],
    "styleInstructions": string[],
    "negativeInstructions": string[]
  }
}`;

function dimension(value: number, confidence = 0.7): { value: number; confidence: number } {
  return {
    value: Math.min(1, Math.max(0, value)),
    confidence: Math.min(1, Math.max(0, confidence)),
  };
}

function buildFallbackInference(
  deterministic: DeterministicProfileSections,
): AiInferenceSections {
  const embeddings = deterministic.styleEmbeddings;
  const metrics = deterministic.rawMetrics;
  const words = deterministic.wordAnalysis;

  const formalityLabel =
    embeddings.professional > 0.6
      ? "formal-professional"
      : embeddings.casual > 0.6
        ? "casual-conversational"
        : "balanced-neutral";

  return {
    styleInference: {
      tone: {
        primary: embeddings.professional > 0.55 ? "professional" : "conversational",
        secondary: [
          embeddings.analytical > 0.5 ? "analytical" : "",
          embeddings.emotional > 0.5 ? "expressive" : "",
        ].filter(Boolean),
        confidence: deterministic.profileMetadata.confidenceScore / 100,
      },
      communicationStyle: {
        directness: dimension(embeddings.concise),
        assertiveness: dimension(embeddings.persuasive * 0.7 + embeddings.professional * 0.3),
        warmth: dimension(embeddings.relationshipFocused),
        socialEnergy: dimension(embeddings.highEnergy),
        humorLikelihood: dimension(embeddings.playful),
        storytellingTendency: dimension(embeddings.storytelling),
        analyticalDepth: dimension(embeddings.analytical),
        persuasiveness: dimension(embeddings.persuasive),
      },
      cadenceProfile: {
        rhythmStyle:
          metrics.sentenceMetrics.averageSentenceLength <= 10
            ? "staccato"
            : metrics.sentenceMetrics.averageSentenceLength <= 18
              ? "balanced"
              : "flowing",
        flowStyle:
          metrics.sentenceMetrics.sentenceLengthStdDeviation > 8
            ? "varied"
            : "steady",
        sentenceVariation:
          metrics.sentenceMetrics.sentenceLengthStdDeviation > 8
            ? "high variation"
            : "consistent length",
        fragmentUsage:
          metrics.sentenceMetrics.fragmentSentenceRate > 0.1
            ? "frequent fragments"
            : "minimal fragments",
        pauseBehavior:
          metrics.punctuationMetrics.dashFrequency > 0.01
            ? "dash-driven pauses"
            : "comma-paced",
        conversationPacing:
          embeddings.highEnergy > 0.5 ? "energetic" : "measured",
      },
      languageBehavior: {
        formalityLevel: formalityLabel,
        vocabularyComplexity:
          metrics.wordMetrics.averageWordLength > 5.2
            ? "elevated"
            : "accessible",
        contractionPreference:
          metrics.wordMetrics.contractionFrequency > 0.02
            ? "uses contractions freely"
            : "avoids contractions",
        emphasisStyle:
          metrics.punctuationMetrics.capitalizationEmphasisRate > 0.005
            ? "caps emphasis"
            : "subtle emphasis",
        transitionStyle:
          words.phrasePatterns.commonTransitions.length > 0
            ? "signature transitions"
            : "minimal transitions",
        emotionalExpressionStyle:
          embeddings.emotional > 0.5 ? "expressive" : "controlled",
        questionUsageStyle:
          metrics.punctuationMetrics.questionPer10Sentences > 1
            ? "rhetorical questions"
            : "declarative default",
        responseStyle: embeddings.concise > 0.55 ? "direct replies" : "elaborative replies",
      },
      psychologicalSignals: {
        certaintyLevel: embeddings.professional * 0.6 + embeddings.persuasive * 0.4,
        optimismLevel: embeddings.relationshipFocused * 0.5 + embeddings.highEnergy * 0.5,
        skepticismLevel: embeddings.analytical * 0.4,
        enthusiasmLevel: embeddings.highEnergy,
        curiosityLevel: metrics.punctuationMetrics.questionPer10Sentences / 10,
        emotionalControl: 1 - embeddings.emotional * 0.5,
      },
    },
    emailGenerationProfile: {
      coreIdentity: {
        writingArchetype:
          embeddings.professional > 0.55
            ? "Trusted Advisor"
            : "Direct Communicator",
        overallVoiceDescription: `Writes with ${formalityLabel} tone, ${metrics.sentenceMetrics.averageSentenceLength.toFixed(0)}-word average sentences, and ${embeddings.concise > 0.5 ? "concise" : "elaborative"} delivery.`,
        voiceSummary: `${formalityLabel} voice with ${embeddings.concise > 0.5 ? "direct" : "expansive"} phrasing.`,
      },
      generationTargets: {
        targetSentenceLength: `${Math.round(metrics.sentenceMetrics.averageSentenceLength)} words`,
        targetParagraphLength: `${Math.round(metrics.structuralMetrics.averageParagraphLength)} words`,
        targetEnergyLevel: embeddings.highEnergy > 0.5 ? "moderate-high" : "moderate",
        targetFormality: formalityLabel,
        targetDirectness: embeddings.concise > 0.55 ? "high" : "moderate",
        targetPersuasiveness: embeddings.persuasive > 0.5 ? "moderate-high" : "moderate",
      },
      emailStructure: {
        greetingStyle: embeddings.casual > 0.5 ? "informal greeting" : "professional greeting",
        openingStyle: deterministic.fewShotExamples.idealOpeners[0]
          ? "pattern-matched opener"
          : "context-first opener",
        bodyFlowStyle:
          metrics.sentenceMetrics.sentenceLengthStdDeviation > 8
            ? "mixed rhythm"
            : "steady rhythm",
        transitionBehavior:
          words.phrasePatterns.commonTransitions.length > 0
            ? "signature transitions"
            : "logical progression",
        ctaStyle: embeddings.persuasive > 0.5 ? "clear direct CTA" : "soft invitation",
        closingStyle: "aligned with opening tone",
        signoffStyle: embeddings.casual > 0.5 ? "first-name casual" : "professional sign-off",
      },
      generationRules: {
        mustInclude: words.categorizedVocabulary.signatureVocabulary.slice(0, 3),
        stronglyPrefer: words.phrasePatterns.signaturePhrases.slice(0, 3).map((p) => p.phrase),
        prefer: words.categorizedVocabulary.transitionalLogic.slice(0, 4),
        neutral: [],
        avoid: ["overly corporate jargon", "generic AI phrasing"],
        stronglyAvoid: ["robotic formality", "template-sounding openers"],
        neverDo: ["break established punctuation habits", "shift formality mid-email"],
      },
      styleBehaviors: {
        usesSentenceFragments: metrics.sentenceMetrics.fragmentSentenceRate > 0.08,
        usesRhetoricalQuestions: metrics.punctuationMetrics.questionPer10Sentences > 1,
        usesEmotionalAmplifiers: words.categorizedVocabulary.emotionalAmplifiers.length > 0,
        usesConversationalTransitions:
          words.categorizedVocabulary.conversationalMarkers.length > 0,
        usesParentheticalThoughts:
          metrics.punctuationMetrics.parenthesesFrequency > 0.005,
        usesDashesFrequently: metrics.punctuationMetrics.dashFrequency > 0.008,
        usesEllipses: metrics.punctuationMetrics.ellipsisFrequency > 0.002,
        usesCapitalizedEmphasis:
          metrics.punctuationMetrics.capitalizationEmphasisRate > 0.004,
        usesShortPunchySentences:
          metrics.sentenceMetrics.sentenceLengthDistribution.short +
            metrics.sentenceMetrics.sentenceLengthDistribution.veryShort >
          0.35,
        usesLongAnalyticalSentences:
          metrics.sentenceMetrics.sentenceLengthDistribution.long +
            metrics.sentenceMetrics.sentenceLengthDistribution.veryLong >
          0.2,
      },
      preferredLanguage: {
        favoriteTransitions: words.phrasePatterns.commonTransitions
          .slice(0, 6)
          .map((entry) => entry.phrase),
        favoriteModifiers: words.categorizedVocabulary.emotionalAmplifiers.slice(0, 6),
        favoriteOpeners: deterministic.fewShotExamples.idealOpeners.slice(0, 6),
        favoriteClosers: deterministic.fewShotExamples.idealClosers.slice(0, 6),
        signatureWords: words.categorizedVocabulary.signatureVocabulary.slice(0, 10),
        signaturePhrases: words.phrasePatterns.signaturePhrases
          .slice(0, 8)
          .map((entry) => entry.phrase),
        commonPersuasivePatterns: words.categorizedVocabulary.persuasiveLanguage.slice(0, 6),
      },
      avoidPatterns: {
        dislikedCorporatePhrases: [
          "synergize",
          "leverage our solutions",
          "circle back",
          "touch base",
        ],
        unnaturalPatterns: ["overly perfect grammar in casual contexts"],
        roboticIndicators: ["excessive hedging", "template transitions"],
        overusedWords: words.topWords.overall.slice(0, 5).map((entry) => entry.word),
      },
    },
    generationPromptData: {
      systemPromptDirectives: [
        `Match ${formalityLabel} register consistently.`,
        `Target ~${Math.round(metrics.sentenceMetrics.averageSentenceLength)} words per sentence.`,
        "Preserve punctuation habits from metrics.",
      ],
      voiceConstraints: [
        embeddings.casual > 0.5 ? "Allow contractions" : "Minimize contractions",
        metrics.punctuationMetrics.dashFrequency > 0.008
          ? "Use dashes for emphasis"
          : "Prefer commas over dashes",
      ],
      styleInstructions: words.categorizedVocabulary.signatureVocabulary
        .slice(0, 5)
        .map((word) => `Naturally incorporate "${word}" when relevant.`),
      negativeInstructions: [
        "Do not sound generic or AI-generated.",
        "Do not shift tone mid-message.",
        "Avoid corporate buzzwords unless present in samples.",
      ],
    },
  };
}

export async function inferStyleSections(
  deterministic: DeterministicProfileSections,
): Promise<AiInferenceSections> {
  const payload = buildAiReviewPayload(deterministic);

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4.1",
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: AI_INFERENCE_SYSTEM_PROMPT },
        { role: "user", content: payload },
      ],
    });

    const content = completion.choices[0].message.content;

    if (!content) {
      return buildFallbackInference(deterministic);
    }

    const parsed = JSON.parse(content) as AiInferenceSections;

    if (!parsed.styleInference || !parsed.emailGenerationProfile) {
      return buildFallbackInference(deterministic);
    }

    return parsed;
  } catch (error) {
    console.error("[styleAnalysis] AI inference failed, using fallback:", error);
    return buildFallbackInference(deterministic);
  }
}

export type { VoiceStyleProfile };
