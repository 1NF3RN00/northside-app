import { isUncommonWord } from "./commonWords";
import {
  EMOTIONAL_SET,
  PHRASE_MIN_OCCURRENCES,
  PHRASE_WEIGHTS,
  SIGNATURE_MIN_OCCURRENCES,
  SIGNATURE_SCORE_THRESHOLD,
  STRUCTURAL_SET,
  TRANSITIONAL_SET,
} from "./constants";
import {
  buildPhraseKey,
  categorizeWord,
  countCapsEmphasisWords,
  countContractions,
  countPattern,
  extractSentenceStarter,
  extractWords,
  getCategoryWeight,
  isFragmentSentence,
  median,
  round,
  splitParagraphs,
  splitSentences,
  standardDeviation,
} from "./textUtils";
import type {
  PhraseEntry,
  ScoredWord,
  StyleAnalysisResult,
  WordCategory,
} from "./types";
import { ANALYSIS_VERSION } from "./types";

const TOP_WORD_LIMIT = 25;
const TOP_PHRASE_LIMIT = 20;
const REPRESENTATIVE_SENTENCES_PER_SAMPLE = 4;

function computeRarityMultiplier(word: string): number {
  let multiplier = 1.0;

  if (word.length > 7) {
    multiplier += 0.3;
  }

  if (isUncommonWord(word)) {
    multiplier += 0.5;
  }

  return multiplier;
}

function scoreWord(
  word: string,
  occurrences: number,
  totalWords: number,
  phraseBoost: number,
): ScoredWord {
  const category = categorizeWord(word);
  const frequency = occurrences / totalWords;
  const rarityMultiplier = computeRarityMultiplier(word);
  const categoryWeight = getCategoryWeight(category);

  const finalScore =
    frequency * categoryWeight * rarityMultiplier * phraseBoost;

  return {
    word,
    category,
    occurrences,
    frequency: round(frequency),
    rarityMultiplier: round(rarityMultiplier),
    categoryWeight,
    phraseBoost: round(phraseBoost),
    finalScore: round(finalScore),
  };
}

function incrementMap(map: Map<string, number>, key: string, amount = 1) {
  map.set(key, (map.get(key) ?? 0) + amount);
}

function mapToPhraseEntries(
  map: Map<string, number>,
  weight: number,
  minOccurrences: number,
): PhraseEntry[] {
  return [...map.entries()]
    .filter(([, count]) => count >= minOccurrences)
    .map(([phrase, count]) => ({
      phrase,
      count,
      weight,
      score: round(count * weight),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_PHRASE_LIMIT);
}

function deriveFlowStyle(averageSentenceLength: number): string {
  if (averageSentenceLength <= 10) return "staccato";
  if (averageSentenceLength <= 18) return "balanced";
  return "flowing";
}

function deriveCadenceStyle(
  sentenceLengthStdDeviation: number,
  oneWordSentenceRate: number,
): string {
  if (oneWordSentenceRate > 0.08) return "punchy";
  if (sentenceLengthStdDeviation > 8) return "varied";
  if (sentenceLengthStdDeviation < 4) return "steady";
  return "mixed";
}

function computeStyleScores(params: {
  conversationalRate: number;
  emotionalRate: number;
  transitionalRate: number;
  contractionFrequency: number;
  questionRate: number;
  exclamationRate: number;
  averageSentenceLength: number;
  averageWordLength: number;
  semicolonFrequency: number;
  capsEmphasisRate: number;
  fragmentSentenceRate: number;
}): StyleAnalysisResult["styleScores"] {
  const {
    conversationalRate,
    emotionalRate,
    transitionalRate,
    contractionFrequency,
    questionRate,
    exclamationRate,
    averageSentenceLength,
    averageWordLength,
    semicolonFrequency,
    capsEmphasisRate,
    fragmentSentenceRate,
  } = params;

  const clamp = (value: number) =>
    round(Math.min(1, Math.max(0, value)));

  const formality = clamp(
    0.65 -
      conversationalRate * 4 -
      contractionFrequency * 3 -
      exclamationRate * 2 -
      capsEmphasisRate * 2 +
      transitionalRate * 2 +
      semicolonFrequency * 5,
  );

  const emotionalIntensity = clamp(
    emotionalRate * 6 +
      exclamationRate * 4 +
      capsEmphasisRate * 3 +
      conversationalRate * 1.5,
  );

  const analyticalDepth = clamp(
    transitionalRate * 5 +
      semicolonFrequency * 6 +
      (averageWordLength > 5 ? 0.15 : 0) +
      (averageSentenceLength > 16 ? 0.15 : 0),
  );

  const socialEnergy = clamp(
    questionRate * 4 +
      exclamationRate * 3 +
      conversationalRate * 3 +
      contractionFrequency * 1.5,
  );

  const persuasiveness = clamp(
    transitionalRate * 4 +
      (averageSentenceLength > 12 && averageSentenceLength < 22 ? 0.2 : 0) +
      emotionalRate * 1.5,
  );

  const humorLikelihood = clamp(
    conversationalRate * 2 +
      contractionFrequency * 2 +
      fragmentSentenceRate * 2 +
      questionRate * 1.5 -
      formality * 0.3,
  );

  const directness = clamp(
    0.55 -
      averageSentenceLength * 0.015 -
      transitionalRate * 2 +
      fragmentSentenceRate * 1.5 +
      (averageSentenceLength < 12 ? 0.15 : 0),
  );

  const storytellingStyle = clamp(
    (averageSentenceLength > 14 ? 0.25 : 0) +
      transitionalRate * 2 +
      (averageWordLength > 4.8 ? 0.15 : 0) +
      emotionalRate * 1.5,
  );

  return {
    formality,
    emotionalIntensity,
    analyticalDepth,
    socialEnergy,
    persuasiveness,
    humorLikelihood,
    directness,
    storytellingStyle,
  };
}

function scoreSentenceSignal(
  sentence: string,
  wordScores: Map<string, ScoredWord>,
): number {
  const words = extractWords(sentence);
  if (words.length === 0) return 0;

  let score = 0;

  for (const word of words) {
    const scored = wordScores.get(word);
    if (scored) {
      score += scored.finalScore * 10;
    }

    if (EMOTIONAL_SET.has(word)) score += 0.5;
    if (TRANSITIONAL_SET.has(word)) score += 0.3;
    if (isUncommonWord(word)) score += 0.4;
    if (STRUCTURAL_SET.has(word)) score -= 0.05;
  }

  if (/\?/.test(sentence)) score += 0.3;
  if (/!/.test(sentence)) score += 0.25;
  if (/—|--/.test(sentence)) score += 0.15;
  if (/\.\.\./.test(sentence)) score += 0.15;

  const lengthPenalty = Math.abs(words.length - 14) * 0.02;
  score -= lengthPenalty;

  return score;
}

function selectRepresentativeSentences(
  samples: string[],
  wordScores: Map<string, ScoredWord>,
): string[][] {
  return samples.map((sample) => {
    const sentences = splitSentences(sample);
    if (sentences.length === 0) return [];

    const ranked = sentences
      .map((sentence) => ({
        sentence,
        score: scoreSentenceSignal(sentence, wordScores),
      }))
      .sort((a, b) => b.score - a.score);

    const selected: string[] = [];
    const seen = new Set<string>();

    for (const item of ranked) {
      const key = item.sentence.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      selected.push(item.sentence);
      if (selected.length >= REPRESENTATIVE_SENTENCES_PER_SAMPLE) break;
    }

    return selected;
  });
}

function groupWordsByCategory(
  scoredWords: ScoredWord[],
): StyleAnalysisResult["wordCategories"] {
  const byCategory: Record<WordCategory, ScoredWord[]> = {
    structural: [],
    conversational: [],
    emotional: [],
    transitional: [],
    unclassified: [],
  };

  for (const word of scoredWords) {
    byCategory[word.category].push(word);
  }

  const sortByScore = (words: ScoredWord[]) =>
    [...words].sort((a, b) => b.finalScore - a.finalScore);

  const signatureVocabulary = scoredWords
    .filter(
      (word) =>
        word.occurrences >= SIGNATURE_MIN_OCCURRENCES &&
        word.finalScore > SIGNATURE_SCORE_THRESHOLD &&
        word.category !== "structural",
    )
    .sort((a, b) => b.finalScore - a.finalScore);

  return {
    structuralWords: sortByScore(byCategory.structural).slice(0, TOP_WORD_LIMIT),
    conversationalMarkers: sortByScore(byCategory.conversational).slice(
      0,
      TOP_WORD_LIMIT,
    ),
    emotionalAmplifiers: sortByScore(byCategory.emotional).slice(
      0,
      TOP_WORD_LIMIT,
    ),
    transitionalLogic: sortByScore(byCategory.transitional).slice(
      0,
      TOP_WORD_LIMIT,
    ),
    signatureVocabulary: signatureVocabulary.slice(0, TOP_WORD_LIMIT),
  };
}

function buildDominantPatterns(result: {
  flowStyle: string;
  cadenceStyle: string;
  wordCategories: StyleAnalysisResult["wordCategories"];
  phrasePatterns: StyleAnalysisResult["phrasePatterns"];
  styleScores: StyleAnalysisResult["styleScores"];
}): string[] {
  const patterns: string[] = [
    `flow:${result.flowStyle}`,
    `cadence:${result.cadenceStyle}`,
  ];

  if (result.wordCategories.conversationalMarkers.length > 0) {
    patterns.push("conversational_markers_present");
  }

  if (result.wordCategories.emotionalAmplifiers.length > 0) {
    patterns.push("emotional_amplification");
  }

  if (result.phrasePatterns.repeatedOpeners.length > 0) {
    patterns.push("repeated_sentence_openers");
  }

  if (result.styleScores.formality > 0.65) patterns.push("formal_register");
  if (result.styleScores.formality < 0.35) patterns.push("informal_register");
  if (result.styleScores.directness > 0.65) patterns.push("direct_communication");
  if (result.styleScores.analyticalDepth > 0.6) patterns.push("analytical_framing");

  return patterns;
}

export function analyzeStyle(writingSamples: string[]): StyleAnalysisResult {
  const joinedText = writingSamples.join("\n\n");
  const paragraphs = splitParagraphs(joinedText);
  const allSentences = paragraphs.flatMap(splitSentences);
  const allWords = extractWords(joinedText);
  const totalWords = allWords.length || 1;

  const wordOccurrences = new Map<string, number>();
  for (const word of allWords) {
    incrementMap(wordOccurrences, word);
  }

  const twoWordPhrases = new Map<string, number>();
  const threeWordPhrases = new Map<string, number>();
  const sentenceStarters = new Map<string, number>();

  for (const sentence of allSentences) {
    const words = extractWords(sentence);

    for (let index = 0; index < words.length - 1; index++) {
      incrementMap(
        twoWordPhrases,
        buildPhraseKey(words.slice(index, index + 2)),
      );
    }

    for (let index = 0; index < words.length - 2; index++) {
      incrementMap(
        threeWordPhrases,
        buildPhraseKey(words.slice(index, index + 3)),
      );
    }

    const starter = extractSentenceStarter(sentence);
    if (starter) {
      incrementMap(sentenceStarters, starter);
    }
  }

  const phraseBoostByWord = new Map<string, number>();
  const registerPhraseWords = (
    phraseMap: Map<string, number>,
    boost: number,
  ) => {
    for (const [phrase, count] of phraseMap.entries()) {
      if (count < PHRASE_MIN_OCCURRENCES) continue;
      for (const word of phrase.split(" ")) {
        const existing = phraseBoostByWord.get(word) ?? 1;
        phraseBoostByWord.set(word, Math.max(existing, boost));
      }
    }
  };

  registerPhraseWords(twoWordPhrases, PHRASE_WEIGHTS.twoWord);
  registerPhraseWords(threeWordPhrases, PHRASE_WEIGHTS.threeWord);
  registerPhraseWords(sentenceStarters, PHRASE_WEIGHTS.sentenceStarter);

  const scoredWords: ScoredWord[] = [...wordOccurrences.entries()].map(
    ([word, occurrences]) =>
      scoreWord(word, occurrences, totalWords, phraseBoostByWord.get(word) ?? 1),
  );

  const wordScores = new Map(scoredWords.map((entry) => [entry.word, entry]));
  const wordCategories = groupWordsByCategory(scoredWords);

  const sentenceWordCounts = allSentences.map((sentence) =>
    extractWords(sentence).length,
  );
  const averageSentenceLength =
    sentenceWordCounts.length > 0
      ? sentenceWordCounts.reduce((sum, count) => sum + count, 0) /
        sentenceWordCounts.length
      : 0;

  const shortSentences = sentenceWordCounts.filter((count) => count <= 8).length;
  const mediumSentences = sentenceWordCounts.filter(
    (count) => count >= 9 && count <= 20,
  ).length;
  const longSentences = sentenceWordCounts.filter((count) => count > 20).length;
  const sentenceTotal = sentenceWordCounts.length || 1;

  const oneWordSentences = sentenceWordCounts.filter((count) => count === 1).length;
  const fragmentSentences = allSentences.filter((sentence, index) =>
    isFragmentSentence(sentence, sentenceWordCounts[index] ?? 0),
  ).length;

  const wordLengths = allWords.map((word) => word.length);
  const averageWordLength =
    wordLengths.length > 0
      ? wordLengths.reduce((sum, length) => sum + length, 0) / wordLengths.length
      : 0;

  const shortWords = wordLengths.filter((length) => length <= 4).length;
  const mediumWords = wordLengths.filter(
    (length) => length >= 5 && length <= 7,
  ).length;
  const longWords = wordLengths.filter((length) => length > 7).length;
  const wordLengthTotal = wordLengths.length || 1;

  const commaCount = countPattern(joinedText, /,/g);
  const periodCount = countPattern(joinedText, /\./g);
  const dashCount = countPattern(joinedText, /—|--/g);
  const semicolonCount = countPattern(joinedText, /;/g);
  const parenthesesCount = countPattern(joinedText, /[()]/g);
  const questionCount = countPattern(joinedText, /\?/g);
  const exclamationCount = countPattern(joinedText, /!/g);
  const ellipsisCount = countPattern(joinedText, /\.\.\.|…/g);
  const contractionCount = countContractions(joinedText);
  const capsEmphasisCount = countCapsEmphasisWords(joinedText);

  const paragraphWordCounts = paragraphs.map((paragraph) =>
    extractWords(paragraph).length,
  );
  const paragraphLengthAverage =
    paragraphWordCounts.length > 0
      ? paragraphWordCounts.reduce((sum, count) => sum + count, 0) /
        paragraphWordCounts.length
      : 0;

  const transitionalOccurrences = scoredWords
    .filter((word) => word.category === "transitional")
    .reduce((sum, word) => sum + word.occurrences, 0);

  const conversationalOccurrences = scoredWords
    .filter((word) => word.category === "conversational")
    .reduce((sum, word) => sum + word.occurrences, 0);

  const emotionalOccurrences = scoredWords
    .filter((word) => word.category === "emotional")
    .reduce((sum, word) => sum + word.occurrences, 0);

  const twoWordPhraseEntries = mapToPhraseEntries(
    twoWordPhrases,
    PHRASE_WEIGHTS.twoWord,
    PHRASE_MIN_OCCURRENCES,
  );
  const threeWordPhraseEntries = mapToPhraseEntries(
    threeWordPhrases,
    PHRASE_WEIGHTS.threeWord,
    PHRASE_MIN_OCCURRENCES,
  );
  const repeatedOpeners = mapToPhraseEntries(
    sentenceStarters,
    PHRASE_WEIGHTS.sentenceStarter,
    PHRASE_MIN_OCCURRENCES,
  );

  const signaturePhrases = [...twoWordPhraseEntries, ...threeWordPhraseEntries]
    .filter((phrase) => phrase.count >= SIGNATURE_MIN_OCCURRENCES)
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_PHRASE_LIMIT);

  const sentenceLengthStdDeviation = standardDeviation(sentenceWordCounts);
  const oneWordSentenceRate = oneWordSentences / sentenceTotal;
  const fragmentSentenceRate = fragmentSentences / sentenceTotal;

  const flowStyle = deriveFlowStyle(averageSentenceLength);
  const cadenceStyle = deriveCadenceStyle(
    sentenceLengthStdDeviation,
    oneWordSentenceRate,
  );

  const styleScores = computeStyleScores({
    conversationalRate: conversationalOccurrences / totalWords,
    emotionalRate: emotionalOccurrences / totalWords,
    transitionalRate: transitionalOccurrences / totalWords,
    contractionFrequency: contractionCount / totalWords,
    questionRate: questionCount / sentenceTotal,
    exclamationRate: exclamationCount / sentenceTotal,
    averageSentenceLength,
    averageWordLength,
    semicolonFrequency: semicolonCount / totalWords,
    capsEmphasisRate: capsEmphasisCount / totalWords,
    fragmentSentenceRate,
  });

  const overallTopWords = [...scoredWords]
    .sort((a, b) => b.occurrences - a.occurrences)
    .slice(0, TOP_WORD_LIMIT);

  const weightedTopWords = [...scoredWords]
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, TOP_WORD_LIMIT);

  const rareHighSignal = [...scoredWords]
    .filter(
      (word) =>
        isUncommonWord(word.word) &&
        word.category !== "structural" &&
        word.occurrences >= 2,
    )
    .sort((a, b) => b.finalScore - a.finalScore)
    .slice(0, TOP_WORD_LIMIT);

  const representativeSentences = selectRepresentativeSentences(
    writingSamples,
    wordScores,
  );

  const highestSignalPhrases = [
    ...signaturePhrases.slice(0, 8).map((entry) => entry.phrase),
    ...repeatedOpeners.slice(0, 4).map((entry) => entry.phrase),
  ];

  const phrasePatterns = {
    twoWordPhrases: twoWordPhraseEntries,
    threeWordPhrases: threeWordPhraseEntries,
    repeatedOpeners,
    signaturePhrases,
  };

  const structuralPatterns = {
    paragraphLengthAverage: round(paragraphLengthAverage),
    transitionDensity: round(transitionalOccurrences / totalWords),
    sentenceStarterRepetition: repeatedOpeners,
    flowStyle,
    cadenceStyle,
  };

  const dominantPatterns = buildDominantPatterns({
    flowStyle,
    cadenceStyle,
    wordCategories,
    phrasePatterns,
    styleScores,
  });

  return {
    metadata: {
      totalWords,
      totalSentences: allSentences.length,
      totalParagraphs: paragraphs.length,
      analysisVersion: ANALYSIS_VERSION,
    },
    sentenceMetrics: {
      averageSentenceLength: round(averageSentenceLength),
      medianSentenceLength: round(median(sentenceWordCounts)),
      sentenceLengthStdDeviation: round(sentenceLengthStdDeviation),
      sentenceLengthDistribution: {
        short: round(shortSentences / sentenceTotal),
        medium: round(mediumSentences / sentenceTotal),
        long: round(longSentences / sentenceTotal),
      },
      oneWordSentenceRate: round(oneWordSentenceRate),
      fragmentSentenceRate: round(fragmentSentenceRate),
    },
    wordMetrics: {
      averageWordLength: round(averageWordLength),
      wordLengthDistribution: {
        short: round(shortWords / wordLengthTotal),
        medium: round(mediumWords / wordLengthTotal),
        long: round(longWords / wordLengthTotal),
      },
      contractionFrequency: round(contractionCount / totalWords),
      questionRate: round(questionCount / sentenceTotal),
      exclamationRate: round(exclamationCount / sentenceTotal),
      ellipsisRate: round(ellipsisCount / sentenceTotal),
      capsEmphasisRate: round(capsEmphasisCount / totalWords),
    },
    punctuationMetrics: {
      commaToPeriodRatio: round(
        periodCount > 0 ? commaCount / periodCount : commaCount,
      ),
      dashFrequency: round(dashCount / totalWords),
      semicolonFrequency: round(semicolonCount / totalWords),
      parenthesesFrequency: round(parenthesesCount / totalWords),
    },
    structuralPatterns,
    wordCategories,
    topWords: {
      overall: overallTopWords,
      weighted: weightedTopWords,
      rareHighSignal,
    },
    phrasePatterns,
    styleScores,
    aiInferenceInput: {
      representativeSentences,
      highestSignalPhrases,
      dominantPatterns,
    },
  };
}

export function buildAiInferencePayload(
  analysis: StyleAnalysisResult,
): string {
  const compactAnalysis = {
    metadata: analysis.metadata,
    sentenceMetrics: analysis.sentenceMetrics,
    wordMetrics: analysis.wordMetrics,
    punctuationMetrics: analysis.punctuationMetrics,
    structuralPatterns: {
      paragraphLengthAverage: analysis.structuralPatterns.paragraphLengthAverage,
      transitionDensity: analysis.structuralPatterns.transitionDensity,
      flowStyle: analysis.structuralPatterns.flowStyle,
      cadenceStyle: analysis.structuralPatterns.cadenceStyle,
      topSentenceStarters: analysis.structuralPatterns.sentenceStarterRepetition
        .slice(0, 8)
        .map((entry) => entry.phrase),
    },
    signatureVocabulary: analysis.wordCategories.signatureVocabulary
      .slice(0, 15)
      .map((entry) => entry.word),
    topWeightedWords: analysis.topWords.weighted
      .slice(0, 15)
      .map((entry) => entry.word),
    rareHighSignalWords: analysis.topWords.rareHighSignal
      .slice(0, 12)
      .map((entry) => entry.word),
    phrasePatterns: {
      twoWord: analysis.phrasePatterns.twoWordPhrases.slice(0, 10),
      threeWord: analysis.phrasePatterns.threeWordPhrases.slice(0, 10),
      repeatedOpeners: analysis.phrasePatterns.repeatedOpeners.slice(0, 8),
      signaturePhrases: analysis.phrasePatterns.signaturePhrases.slice(0, 10),
    },
    styleScores: analysis.styleScores,
    dominantPatterns: analysis.aiInferenceInput.dominantPatterns,
    highestSignalPhrases: analysis.aiInferenceInput.highestSignalPhrases,
    representativeSentences: analysis.aiInferenceInput.representativeSentences,
  };

  return JSON.stringify(compactAnalysis, null, 2);
}
