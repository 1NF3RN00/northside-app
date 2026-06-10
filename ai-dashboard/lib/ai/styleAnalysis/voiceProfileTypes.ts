import { ANALYSIS_VERSION } from "./types";

export { ANALYSIS_VERSION };

export interface WordRank {
  word: string;
  count: number;
  score: number;
}

export interface PhraseRank {
  phrase: string;
  count: number;
}

export interface StyleDimension {
  value: number;
  confidence: number;
}

export interface VoiceStyleProfile {
  profileMetadata: {
    profileId: string;
    analysisVersion: string;
    createdAt: string;
    updatedAt: string;
    sampleSize: {
      totalWords: number;
      totalSentences: number;
      totalParagraphs: number;
      analyzedCharacters: number;
    };
    confidenceScore: number;
  };
  rawMetrics: {
    sentenceMetrics: {
      averageSentenceLength: number;
      medianSentenceLength: number;
      sentenceLengthStdDeviation: number;
      sentenceLengthDistribution: {
        veryShort: number;
        short: number;
        medium: number;
        long: number;
        veryLong: number;
      };
      oneWordSentenceRate: number;
      fragmentSentenceRate: number;
      runOnSentenceLikelihood: number;
    };
    wordMetrics: {
      averageWordLength: number;
      wordLengthDistribution: {
        short: number;
        medium: number;
        long: number;
      };
      contractionFrequency: number;
      rareWordDensity: number;
      vocabularyDiversity: number;
      repeatedWordFrequency: number;
    };
    punctuationMetrics: {
      commaToPeriodRatio: number;
      exclamationPer10Sentences: number;
      questionPer10Sentences: number;
      ellipsisFrequency: number;
      dashFrequency: number;
      semicolonFrequency: number;
      parenthesesFrequency: number;
      capitalizationEmphasisRate: number;
    };
    structuralMetrics: {
      averageParagraphLength: number;
      paragraphVariance: number;
      transitionDensity: number;
      sentenceStarterRepetition: number;
      topicShiftFrequency: number;
    };
  };
  wordAnalysis: {
    topWords: {
      overall: WordRank[];
      weighted: WordRank[];
      highSignal: WordRank[];
      rareHighSignal: WordRank[];
    };
    categorizedVocabulary: {
      structuralWords: string[];
      conversationalMarkers: string[];
      emotionalAmplifiers: string[];
      transitionalLogic: string[];
      signatureVocabulary: string[];
      persuasiveLanguage: string[];
      analyticalLanguage: string[];
      socialLanguage: string[];
      urgencyLanguage: string[];
    };
    phrasePatterns: {
      twoWordPhrases: PhraseRank[];
      threeWordPhrases: PhraseRank[];
      repeatedSentenceOpeners: PhraseRank[];
      signaturePhrases: PhraseRank[];
      commonTransitions: PhraseRank[];
      commonClosers: PhraseRank[];
    };
  };
  styleInference: {
    tone: {
      primary: string;
      secondary: string[];
      confidence: number;
    };
    communicationStyle: {
      directness: StyleDimension;
      assertiveness: StyleDimension;
      warmth: StyleDimension;
      socialEnergy: StyleDimension;
      humorLikelihood: StyleDimension;
      storytellingTendency: StyleDimension;
      analyticalDepth: StyleDimension;
      persuasiveness: StyleDimension;
    };
    cadenceProfile: {
      rhythmStyle: string;
      flowStyle: string;
      sentenceVariation: string;
      fragmentUsage: string;
      pauseBehavior: string;
      conversationPacing: string;
    };
    languageBehavior: {
      formalityLevel: string;
      vocabularyComplexity: string;
      contractionPreference: string;
      emphasisStyle: string;
      transitionStyle: string;
      emotionalExpressionStyle: string;
      questionUsageStyle: string;
      responseStyle: string;
    };
    psychologicalSignals: {
      certaintyLevel: number;
      optimismLevel: number;
      skepticismLevel: number;
      enthusiasmLevel: number;
      curiosityLevel: number;
      emotionalControl: number;
    };
  };
  emailGenerationProfile: {
    coreIdentity: {
      writingArchetype: string;
      overallVoiceDescription: string;
      voiceSummary: string;
    };
    generationTargets: {
      targetSentenceLength: string;
      targetParagraphLength: string;
      targetEnergyLevel: string;
      targetFormality: string;
      targetDirectness: string;
      targetPersuasiveness: string;
    };
    emailStructure: {
      greetingStyle: string;
      openingStyle: string;
      bodyFlowStyle: string;
      transitionBehavior: string;
      ctaStyle: string;
      closingStyle: string;
      signoffStyle: string;
    };
    generationRules: {
      mustInclude: string[];
      stronglyPrefer: string[];
      prefer: string[];
      neutral: string[];
      avoid: string[];
      stronglyAvoid: string[];
      neverDo: string[];
    };
    styleBehaviors: {
      usesSentenceFragments: boolean;
      usesRhetoricalQuestions: boolean;
      usesEmotionalAmplifiers: boolean;
      usesConversationalTransitions: boolean;
      usesParentheticalThoughts: boolean;
      usesDashesFrequently: boolean;
      usesEllipses: boolean;
      usesCapitalizedEmphasis: boolean;
      usesShortPunchySentences: boolean;
      usesLongAnalyticalSentences: boolean;
    };
    preferredLanguage: {
      favoriteTransitions: string[];
      favoriteModifiers: string[];
      favoriteOpeners: string[];
      favoriteClosers: string[];
      signatureWords: string[];
      signaturePhrases: string[];
      commonPersuasivePatterns: string[];
    };
    avoidPatterns: {
      dislikedCorporatePhrases: string[];
      unnaturalPatterns: string[];
      roboticIndicators: string[];
      overusedWords: string[];
    };
  };
  styleEmbeddings: {
    casual: number;
    professional: number;
    analytical: number;
    persuasive: number;
    storytelling: number;
    playful: number;
    emotional: number;
    concise: number;
    technical: number;
    salesFocused: number;
    relationshipFocused: number;
    highEnergy: number;
    minimalist: number;
  };
  fewShotExamples: {
    idealOpeners: string[];
    idealTransitions: string[];
    idealCTAs: string[];
    idealClosers: string[];
    highSignalSentences: string[];
  };
  generationPromptData: {
    systemPromptDirectives: string[];
    voiceConstraints: string[];
    styleInstructions: string[];
    negativeInstructions: string[];
  };
}

export interface AiInferenceSections {
  styleInference: VoiceStyleProfile["styleInference"];
  emailGenerationProfile: VoiceStyleProfile["emailGenerationProfile"];
  generationPromptData: VoiceStyleProfile["generationPromptData"];
}

export interface DeterministicProfileSections {
  profileMetadata: VoiceStyleProfile["profileMetadata"];
  rawMetrics: VoiceStyleProfile["rawMetrics"];
  wordAnalysis: VoiceStyleProfile["wordAnalysis"];
  styleEmbeddings: VoiceStyleProfile["styleEmbeddings"];
  fewShotExamples: VoiceStyleProfile["fewShotExamples"];
}
