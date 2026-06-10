import {
  ANALYTICAL_SET,
  PERSUASIVE_SET,
  SOCIAL_SET,
  TRANSITIONAL_SET,
  URGENCY_SET,
} from "./constants";
import { isUncommonWord } from "./commonWords";
import type { StyleAnalysisResult, ScoredWord, PhraseEntry } from "./types";
import { ANALYSIS_VERSION } from "./types";
import {
  buildPhraseKey,
  extractWords,
  round,
  splitParagraphs,
  splitSentences,
  standardDeviation,
} from "./textUtils";
import type {
  AiInferenceSections,
  DeterministicProfileSections,
  PhraseRank,
  VoiceStyleProfile,
  WordRank,
} from "./voiceProfileTypes";

function toWordRank(entry: ScoredWord): WordRank {
  return {
    word: entry.word,
    count: entry.occurrences,
    score: entry.finalScore,
  };
}

function toPhraseRank(entry: PhraseEntry): PhraseRank {
  return { phrase: entry.phrase, count: entry.count };
}

function clamp(value: number): number {
  return round(Math.min(1, Math.max(0, value)));
}

function collectCategoryWords(
  words: string[],
  categorySet: Set<string>,
): string[] {
  const counts = new Map<string, number>();

  for (const word of words) {
    if (categorySet.has(word)) {
      incrementMap(counts, word);
    }
  }

  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 20)
    .map(([word]) => word);
}

function incrementMap(map: Map<string, number>, key: string) {
  map.set(key, (map.get(key) ?? 0) + 1);
}

function trackPhraseEnds(sentences: string[]): Map<string, number> {
  const closers = new Map<string, number>();

  for (const sentence of sentences) {
    const words = extractWords(sentence);
    if (words.length < 2) continue;

    const closer = buildPhraseKey(words.slice(-2));
    incrementMap(closers, closer);
  }

  return closers;
}

function trackTransitions(words: string[]): Map<string, number> {
  const transitions = new Map<string, number>();

  for (const word of words) {
    if (TRANSITIONAL_SET.has(word)) {
      incrementMap(transitions, word);
    }
  }

  return transitions;
}

function computeTopicShiftFrequency(paragraphs: string[]): number {
  if (paragraphs.length <= 1) return 0;

  let shifts = 0;

  for (let index = 1; index < paragraphs.length; index++) {
    const prevWords = extractWords(paragraphs[index - 1]);
    const currWords = extractWords(paragraphs[index]);

    if (prevWords.length === 0 || currWords.length === 0) continue;

    const prevStarter = prevWords.slice(0, 3).join(" ");
    const currStarter = currWords.slice(0, 3).join(" ");

    if (prevStarter !== currStarter) {
      shifts++;
    }
  }

  return round(shifts / (paragraphs.length - 1));
}

function computeRunOnLikelihood(sentences: string[]): number {
  if (sentences.length === 0) return 0;

  let runOns = 0;

  for (const sentence of sentences) {
    const wordCount = extractWords(sentence).length;
    const commaChains = (sentence.match(/,/g) ?? []).length;
    const hasConjunctionChain =
      /\b(and|but|so|because|which|who|that)\b.*\b(and|but|so|because|which|who|that)\b/i.test(
        sentence,
      );

    if (wordCount > 35 || (commaChains >= 3 && wordCount > 20) || hasConjunctionChain) {
      runOns++;
    }
  }

  return round(runOns / sentences.length);
}

function computeConfidenceScore(
  totalWords: number,
  sampleCount: number,
  vocabularyDiversity: number,
): number {
  const wordFactor = Math.min(1, totalWords / 2500);
  const sampleFactor = Math.min(1, sampleCount / 5);
  const diversityFactor = vocabularyDiversity;

  const score =
    wordFactor * 0.5 + sampleFactor * 0.3 + diversityFactor * 0.2;

  return Math.min(98, Math.max(10, Math.round(score * 100)));
}

function computeStyleEmbeddings(
  analysis: StyleAnalysisResult,
  wordAnalysis: VoiceStyleProfile["wordAnalysis"],
  rawMetrics: VoiceStyleProfile["rawMetrics"],
): VoiceStyleProfile["styleEmbeddings"] {
  const scores = analysis.styleScores;
  const persuasiveRate =
    wordAnalysis.categorizedVocabulary.persuasiveLanguage.length / 20;
  const socialRate =
    wordAnalysis.categorizedVocabulary.socialLanguage.length / 20;
  const analyticalRate =
    wordAnalysis.categorizedVocabulary.analyticalLanguage.length / 20;

  return {
    casual: clamp(
      (1 - scores.formality) * 0.6 +
        rawMetrics.wordMetrics.contractionFrequency * 8 +
        scores.humorLikelihood * 0.3,
    ),
    professional: clamp(scores.formality * 0.7 + scores.analyticalDepth * 0.3),
    analytical: clamp(scores.analyticalDepth * 0.6 + analyticalRate * 0.4),
    persuasive: clamp(scores.persuasiveness * 0.7 + persuasiveRate * 0.3),
    storytelling: clamp(scores.storytellingStyle),
    playful: clamp(scores.humorLikelihood * 0.8 + scores.socialEnergy * 0.2),
    emotional: clamp(scores.emotionalIntensity),
    concise: clamp(scores.directness * 0.7 + (1 - rawMetrics.sentenceMetrics.averageSentenceLength / 30) * 0.3),
    technical: clamp(
      rawMetrics.wordMetrics.rareWordDensity * 0.4 +
        analyticalRate * 0.3 +
        scores.analyticalDepth * 0.3,
    ),
    salesFocused: clamp(persuasiveRate * 0.6 + scores.persuasiveness * 0.4),
    relationshipFocused: clamp(socialRate * 0.6 + scores.socialEnergy * 0.4),
    highEnergy: clamp(
      scores.socialEnergy * 0.5 +
        scores.emotionalIntensity * 0.3 +
        rawMetrics.punctuationMetrics.exclamationPer10Sentences / 10,
    ),
    minimalist: clamp(
      scores.directness * 0.4 +
        (1 - rawMetrics.punctuationMetrics.dashFrequency * 20) * 0.3 +
        (rawMetrics.sentenceMetrics.averageSentenceLength < 12 ? 0.3 : 0),
    ),
  };
}

export function buildDeterministicProfile(
  writingSamples: string[],
  analysis: StyleAnalysisResult,
  options?: {
    profileId?: string;
    createdAt?: string;
  },
): DeterministicProfileSections {
  const joinedText = writingSamples.join("\n\n");
  const paragraphs = splitParagraphs(joinedText);
  const allSentences = paragraphs.flatMap(splitSentences);
  const allWords = extractWords(joinedText);
  const totalWords = allWords.length || 1;
  const uniqueWords = new Set(allWords);
  const sentenceTotal = allSentences.length || 1;

  const sentenceWordCounts = allSentences.map(
    (sentence) => extractWords(sentence).length,
  );

  const veryShort = sentenceWordCounts.filter((count) => count <= 3).length;
  const short = sentenceWordCounts.filter((count) => count >= 4 && count <= 8).length;
  const medium = sentenceWordCounts.filter(
    (count) => count >= 9 && count <= 20,
  ).length;
  const long = sentenceWordCounts.filter(
    (count) => count >= 21 && count <= 35,
  ).length;
  const veryLong = sentenceWordCounts.filter((count) => count > 35).length;

  const rareWordCount = allWords.filter(
    (word) => isUncommonWord(word) && word.length > 3,
  ).length;

  const wordCounts = new Map<string, number>();
  for (const word of allWords) {
    incrementMap(wordCounts, word);
  }

  const repeatedWords = [...wordCounts.values()].filter((count) => count >= 3).length;

  const paragraphWordCounts = paragraphs.map(
    (paragraph) => extractWords(paragraph).length,
  );

  const closers = trackPhraseEnds(allSentences);
  const transitions = trackTransitions(allWords);

  const commonClosers: PhraseRank[] = [...closers.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([phrase, count]) => ({ phrase, count }));

  const commonTransitions: PhraseRank[] = [...transitions.entries()]
    .filter(([, count]) => count >= 2)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 15)
    .map(([phrase, count]) => ({ phrase, count }));

  const highSignal = analysis.topWords.weighted
    .filter((word) => word.finalScore > 0.15 && word.category !== "structural")
    .slice(0, 20);

  const vocabularyDiversity = round(uniqueWords.size / totalWords);

  const rawMetrics: VoiceStyleProfile["rawMetrics"] = {
    sentenceMetrics: {
      averageSentenceLength: analysis.sentenceMetrics.averageSentenceLength,
      medianSentenceLength: analysis.sentenceMetrics.medianSentenceLength,
      sentenceLengthStdDeviation:
        analysis.sentenceMetrics.sentenceLengthStdDeviation,
      sentenceLengthDistribution: {
        veryShort: round(veryShort / sentenceTotal),
        short: round(short / sentenceTotal),
        medium: round(medium / sentenceTotal),
        long: round(long / sentenceTotal),
        veryLong: round(veryLong / sentenceTotal),
      },
      oneWordSentenceRate: analysis.sentenceMetrics.oneWordSentenceRate,
      fragmentSentenceRate: analysis.sentenceMetrics.fragmentSentenceRate,
      runOnSentenceLikelihood: computeRunOnLikelihood(allSentences),
    },
    wordMetrics: {
      averageWordLength: analysis.wordMetrics.averageWordLength,
      wordLengthDistribution: analysis.wordMetrics.wordLengthDistribution,
      contractionFrequency: analysis.wordMetrics.contractionFrequency,
      rareWordDensity: round(rareWordCount / totalWords),
      vocabularyDiversity,
      repeatedWordFrequency: round(repeatedWords / (uniqueWords.size || 1)),
    },
    punctuationMetrics: {
      commaToPeriodRatio: analysis.punctuationMetrics.commaToPeriodRatio,
      exclamationPer10Sentences: round(
        analysis.wordMetrics.exclamationRate * 10,
      ),
      questionPer10Sentences: round(
        analysis.wordMetrics.questionRate * 10,
      ),
      ellipsisFrequency: analysis.wordMetrics.ellipsisRate,
      dashFrequency: analysis.punctuationMetrics.dashFrequency,
      semicolonFrequency: analysis.punctuationMetrics.semicolonFrequency,
      parenthesesFrequency: analysis.punctuationMetrics.parenthesesFrequency,
      capitalizationEmphasisRate: analysis.wordMetrics.capsEmphasisRate,
    },
    structuralMetrics: {
      averageParagraphLength: analysis.structuralPatterns.paragraphLengthAverage,
      paragraphVariance: round(standardDeviation(paragraphWordCounts)),
      transitionDensity: analysis.structuralPatterns.transitionDensity,
      sentenceStarterRepetition: round(
        analysis.structuralPatterns.sentenceStarterRepetition.length /
          Math.max(allSentences.length, 1),
      ),
      topicShiftFrequency: computeTopicShiftFrequency(paragraphs),
    },
  };

  const wordAnalysis: VoiceStyleProfile["wordAnalysis"] = {
    topWords: {
      overall: analysis.topWords.overall.slice(0, 20).map(toWordRank),
      weighted: analysis.topWords.weighted.slice(0, 20).map(toWordRank),
      highSignal: highSignal.map(toWordRank),
      rareHighSignal: analysis.topWords.rareHighSignal.slice(0, 20).map(toWordRank),
    },
    categorizedVocabulary: {
      structuralWords: analysis.wordCategories.structuralWords
        .slice(0, 15)
        .map((entry) => entry.word),
      conversationalMarkers: analysis.wordCategories.conversationalMarkers
        .slice(0, 15)
        .map((entry) => entry.word),
      emotionalAmplifiers: analysis.wordCategories.emotionalAmplifiers
        .slice(0, 15)
        .map((entry) => entry.word),
      transitionalLogic: analysis.wordCategories.transitionalLogic
        .slice(0, 15)
        .map((entry) => entry.word),
      signatureVocabulary: analysis.wordCategories.signatureVocabulary
        .slice(0, 20)
        .map((entry) => entry.word),
      persuasiveLanguage: collectCategoryWords(allWords, PERSUASIVE_SET),
      analyticalLanguage: collectCategoryWords(allWords, ANALYTICAL_SET),
      socialLanguage: collectCategoryWords(allWords, SOCIAL_SET),
      urgencyLanguage: collectCategoryWords(allWords, URGENCY_SET),
    },
    phrasePatterns: {
      twoWordPhrases: analysis.phrasePatterns.twoWordPhrases
        .slice(0, 15)
        .map(toPhraseRank),
      threeWordPhrases: analysis.phrasePatterns.threeWordPhrases
        .slice(0, 15)
        .map(toPhraseRank),
      repeatedSentenceOpeners: analysis.phrasePatterns.repeatedOpeners
        .slice(0, 12)
        .map(toPhraseRank),
      signaturePhrases: analysis.phrasePatterns.signaturePhrases
        .slice(0, 12)
        .map(toPhraseRank),
      commonTransitions,
      commonClosers,
    },
  };

  const styleEmbeddings = computeStyleEmbeddings(
    analysis,
    wordAnalysis,
    rawMetrics,
  );

  const representativeFlat = analysis.aiInferenceInput.representativeSentences.flat();

  const fewShotExamples: VoiceStyleProfile["fewShotExamples"] = {
    idealOpeners: analysis.phrasePatterns.repeatedOpeners
      .slice(0, 6)
      .map((entry) => entry.phrase),
    idealTransitions: commonTransitions.slice(0, 6).map((entry) => entry.phrase),
    idealCTAs: [],
    idealClosers: commonClosers.slice(0, 6).map((entry) => entry.phrase),
    highSignalSentences: representativeFlat.slice(0, 12),
  };

  const now = new Date().toISOString();

  const profileMetadata: VoiceStyleProfile["profileMetadata"] = {
    profileId: options?.profileId ?? crypto.randomUUID(),
    analysisVersion: ANALYSIS_VERSION,
    createdAt: options?.createdAt ?? now,
    updatedAt: now,
    sampleSize: {
      totalWords: analysis.metadata.totalWords,
      totalSentences: analysis.metadata.totalSentences,
      totalParagraphs: analysis.metadata.totalParagraphs,
      analyzedCharacters: joinedText.length,
    },
    confidenceScore: computeConfidenceScore(
      analysis.metadata.totalWords,
      writingSamples.length,
      vocabularyDiversity,
    ),
  };

  return {
    profileMetadata,
    rawMetrics,
    wordAnalysis,
    styleEmbeddings,
    fewShotExamples,
  };
}

export function mergeVoiceProfile(
  deterministic: DeterministicProfileSections,
  aiSections: AiInferenceSections,
): VoiceStyleProfile {
  return {
    profileMetadata: deterministic.profileMetadata,
    rawMetrics: deterministic.rawMetrics,
    wordAnalysis: deterministic.wordAnalysis,
    styleInference: aiSections.styleInference,
    emailGenerationProfile: aiSections.emailGenerationProfile,
    styleEmbeddings: deterministic.styleEmbeddings,
    fewShotExamples: deterministic.fewShotExamples,
    generationPromptData: aiSections.generationPromptData,
  };
}

export function buildAiReviewPayload(
  deterministic: DeterministicProfileSections,
): string {
  return JSON.stringify(
    {
      profileMetadata: deterministic.profileMetadata,
      rawMetrics: deterministic.rawMetrics,
      wordAnalysis: deterministic.wordAnalysis,
      styleEmbeddings: deterministic.styleEmbeddings,
      fewShotExamples: deterministic.fewShotExamples,
    },
    null,
    2,
  );
}

export function getVoiceSummary(profile: VoiceStyleProfile): string {
  return (
    profile.emailGenerationProfile.coreIdentity.voiceSummary ||
    profile.emailGenerationProfile.coreIdentity.overallVoiceDescription ||
    profile.emailGenerationProfile.coreIdentity.writingArchetype ||
    ""
  );
}
