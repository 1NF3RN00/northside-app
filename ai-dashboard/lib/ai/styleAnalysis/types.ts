export const ANALYSIS_VERSION = "1.0.0";

export type WordCategory =
  | "structural"
  | "conversational"
  | "emotional"
  | "transitional"
  | "unclassified";

export interface ScoredWord {
  word: string;
  category: WordCategory;
  occurrences: number;
  frequency: number;
  rarityMultiplier: number;
  categoryWeight: number;
  phraseBoost: number;
  finalScore: number;
}

export interface PhraseEntry {
  phrase: string;
  count: number;
  weight: number;
  score: number;
}

export interface StyleAnalysisResult {
  metadata: {
    totalWords: number;
    totalSentences: number;
    totalParagraphs: number;
    analysisVersion: string;
  };
  sentenceMetrics: {
    averageSentenceLength: number;
    medianSentenceLength: number;
    sentenceLengthStdDeviation: number;
    sentenceLengthDistribution: {
      short: number;
      medium: number;
      long: number;
    };
    oneWordSentenceRate: number;
    fragmentSentenceRate: number;
  };
  wordMetrics: {
    averageWordLength: number;
    wordLengthDistribution: {
      short: number;
      medium: number;
      long: number;
    };
    contractionFrequency: number;
    questionRate: number;
    exclamationRate: number;
    ellipsisRate: number;
    capsEmphasisRate: number;
  };
  punctuationMetrics: {
    commaToPeriodRatio: number;
    dashFrequency: number;
    semicolonFrequency: number;
    parenthesesFrequency: number;
  };
  structuralPatterns: {
    paragraphLengthAverage: number;
    transitionDensity: number;
    sentenceStarterRepetition: PhraseEntry[];
    flowStyle: string;
    cadenceStyle: string;
  };
  wordCategories: {
    structuralWords: ScoredWord[];
    conversationalMarkers: ScoredWord[];
    emotionalAmplifiers: ScoredWord[];
    transitionalLogic: ScoredWord[];
    signatureVocabulary: ScoredWord[];
  };
  topWords: {
    overall: ScoredWord[];
    weighted: ScoredWord[];
    rareHighSignal: ScoredWord[];
  };
  phrasePatterns: {
    twoWordPhrases: PhraseEntry[];
    threeWordPhrases: PhraseEntry[];
    repeatedOpeners: PhraseEntry[];
    signaturePhrases: PhraseEntry[];
  };
  styleScores: {
    formality: number;
    emotionalIntensity: number;
    analyticalDepth: number;
    socialEnergy: number;
    persuasiveness: number;
    humorLikelihood: number;
    directness: number;
    storytellingStyle: number;
  };
  aiInferenceInput: {
    representativeSentences: string[][];
    highestSignalPhrases: string[];
    dominantPatterns: string[];
  };
}
