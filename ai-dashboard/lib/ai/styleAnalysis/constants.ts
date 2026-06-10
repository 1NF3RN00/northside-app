export const STRUCTURAL_WORDS = [
  "the", "a", "an", "and", "or", "but",
  "if", "then", "than", "of", "at", "by",
  "for", "with", "about", "against", "between",
  "into", "through", "during", "before", "after",
  "above", "below", "to", "from", "up", "down",
  "in", "out", "on", "off", "over", "under",
  "is", "are", "was", "were", "be", "been", "being",
  "have", "has", "had", "do", "does", "did",
  "will", "would", "could", "should", "may", "might",
  "must", "shall", "can", "it", "its", "this", "that",
  "these", "those", "i", "you", "he", "she", "we", "they",
  "me", "him", "her", "us", "them", "my", "your", "his",
  "our", "their", "what", "which", "who", "whom", "when",
  "where", "why", "how", "all", "each", "every", "both",
  "few", "more", "most", "other", "some", "such", "no",
  "nor", "not", "only", "own", "same", "so", "than", "too",
  "very", "just", "also", "as", "there", "here",
];

export const CONVERSATIONAL_MARKERS = [
  "honestly", "literally", "basically", "actually",
  "genuinely", "seriously", "probably", "maybe",
  "definitely", "kinda", "sorta", "like",
  "personally", "frankly", "technically",
  "obviously", "clearly", "lowkey", "highkey",
];

export const EMOTIONAL_AMPLIFIERS = [
  "insanely", "ridiculously", "extremely",
  "wildly", "massively", "crazy", "unbelievably",
  "incredibly", "totally", "completely",
  "absolutely", "super", "so",
];

export const TRANSITIONAL_LOGIC = [
  "however", "therefore", "meanwhile",
  "although", "because", "furthermore",
  "additionally", "moreover", "instead",
  "otherwise", "specifically", "essentially",
  "ultimately", "consequently", "nevertheless",
];

export const CATEGORY_WEIGHTS = {
  structural: 0.05,
  conversational: 1.2,
  emotional: 1.4,
  transitional: 1.1,
  unclassified: 1.0,
} as const;

export const PHRASE_WEIGHTS = {
  twoWord: 1.5,
  threeWord: 2.2,
  sentenceStarter: 2.5,
} as const;

export const PHRASE_MIN_OCCURRENCES = 2;
export const SIGNATURE_MIN_OCCURRENCES = 3;
export const SIGNATURE_SCORE_THRESHOLD = 0.8;

export const STRUCTURAL_SET = new Set(STRUCTURAL_WORDS);
export const CONVERSATIONAL_SET = new Set(CONVERSATIONAL_MARKERS);
export const EMOTIONAL_SET = new Set(EMOTIONAL_AMPLIFIERS);
export const TRANSITIONAL_SET = new Set(TRANSITIONAL_LOGIC);

export const PERSUASIVE_LANGUAGE = [
  "discover", "proven", "guarantee", "transform", "exclusive",
  "limited", "free", "save", "best", "results", "solution",
  "benefit", "value", "invest", "opportunity", "trusted",
  "leading", "compelling", "impact", "growth", "success",
];

export const ANALYTICAL_LANGUAGE = [
  "data", "analysis", "metric", "framework", "logic",
  "evidence", "hypothesis", "variable", "correlation",
  "methodology", "quantify", "assessment", "evaluate",
  "benchmark", "optimize", "insight", "pattern", "structure",
  "system", "process",
];

export const SOCIAL_LANGUAGE = [
  "team", "community", "together", "connect", "share",
  "collaborate", "relationship", "friend", "love",
  "appreciate", "grateful", "celebrate", "welcome",
  "folks", "everyone", "yall", "hey", "thanks",
];

export const URGENCY_LANGUAGE = [
  "urgent", "immediately", "asap", "deadline", "now",
  "today", "hurry", "quick", "fast", "limited",
  "expires", "final", "last", "critical", "rush",
  "prompt", "soon", "deadline",
];

export const PERSUASIVE_SET = new Set(PERSUASIVE_LANGUAGE);
export const ANALYTICAL_SET = new Set(ANALYTICAL_LANGUAGE);
export const SOCIAL_SET = new Set(SOCIAL_LANGUAGE.map((w) => w.trim()));
export const URGENCY_SET = new Set(URGENCY_LANGUAGE);
