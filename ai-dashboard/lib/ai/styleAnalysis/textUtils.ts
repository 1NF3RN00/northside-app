import type { WordCategory } from "./types";
import {
  CATEGORY_WEIGHTS,
  CONVERSATIONAL_SET,
  EMOTIONAL_SET,
  STRUCTURAL_SET,
  TRANSITIONAL_SET,
} from "./constants";

const CONTRACTION_PATTERN =
  /\b(?:i'm|you're|he's|she's|it's|we're|they're|i've|you've|we've|they've|i'll|you'll|he'll|she'll|we'll|they'll|i'd|you'd|he'd|she'd|we'd|they'd|isn't|aren't|wasn't|weren't|haven't|hasn't|hadn't|don't|doesn't|didn't|won't|wouldn't|shouldn't|couldn't|can't|mustn't|let's|that's|who's|what's|here's|there's|gonna|wanna|gotta|kinda|sorta|y'all|ain't)\b/gi;

const WORD_PATTERN = /[a-z']+/gi;

export function normalizeWord(raw: string): string {
  return raw.toLowerCase().replace(/[^a-z']/g, "").trim();
}

export function extractWords(text: string): string[] {
  const matches = text.match(WORD_PATTERN);
  if (!matches) return [];
  return matches.map(normalizeWord).filter((word) => word.length > 0);
}

export function splitParagraphs(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

export function splitSentences(text: string): string[] {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (!normalized) return [];

  const parts = normalized.split(/(?<=[.!?…])\s+/);
  return parts.map((sentence) => sentence.trim()).filter(Boolean);
}

export function categorizeWord(word: string): WordCategory {
  if (STRUCTURAL_SET.has(word)) return "structural";
  if (CONVERSATIONAL_SET.has(word)) return "conversational";
  if (EMOTIONAL_SET.has(word)) return "emotional";
  if (TRANSITIONAL_SET.has(word)) return "transitional";
  return "unclassified";
}

export function getCategoryWeight(category: WordCategory): number {
  return CATEGORY_WEIGHTS[category];
}

export function countContractions(text: string): number {
  const matches = text.match(CONTRACTION_PATTERN);
  return matches ? matches.length : 0;
}

export function countPattern(text: string, pattern: RegExp): number {
  const matches = text.match(pattern);
  return matches ? matches.length : 0;
}

export function countCapsEmphasisWords(text: string): number {
  const words = text.split(/\s+/);
  let count = 0;

  for (const raw of words) {
    const cleaned = raw.replace(/[^a-zA-Z]/g, "");
    if (cleaned.length >= 2 && cleaned === cleaned.toUpperCase()) {
      count++;
    }
  }

  return count;
}

export function median(values: number[]): number {
  if (values.length === 0) return 0;

  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);

  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }

  return sorted[mid];
}

export function standardDeviation(values: number[]): number {
  if (values.length === 0) return 0;

  const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
  const variance =
    values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;

  return Math.sqrt(variance);
}

export function round(value: number, decimals = 4): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function isFragmentSentence(sentence: string, wordCount: number): boolean {
  if (wordCount <= 1) return false;

  const trimmed = sentence.trim();
  const endsWithTerminal = /[.!?…]$/.test(trimmed);
  const endsWithCommaOrDash = /[,;:—-]$/.test(trimmed);
  const startsLowercase = /^[a-z]/.test(trimmed);

  const hasVerbLike =
    /\b(?:is|are|was|were|be|been|being|have|has|had|do|does|did|will|would|could|should|can|may|might|must|shall|go|goes|went|get|gets|got|make|makes|made|think|thinks|thought|know|knows|knew|feel|feels|felt|want|wants|wanted|need|needs|needed|see|sees|saw|say|says|said|come|comes|came|take|takes|took|give|gives|gave|use|uses|used|find|finds|found|tell|tells|told|ask|asks|asked|work|works|worked|seem|seems|seemed|try|tries|tried|leave|leaves|left|call|calls|called|keep|keeps|kept|let|lets|put|puts|mean|means|meant|set|sets|show|shows|showed|hear|hears|heard|play|plays|played|run|runs|ran|move|moves|moved|live|lives|lived|believe|believes|believed|bring|brings|brought|happen|happens|happened|write|writes|wrote|provide|provides|provided|sit|sits|sat|stand|stands|stood|lose|loses|lost|pay|pays|paid|meet|meets|met|include|includes|included|continue|continues|continued|learn|learns|learned|change|changes|changed|lead|leads|led|understand|understands|understood|watch|watches|watched|follow|follows|followed|stop|stops|stopped|create|creates|created|speak|speaks|spoke|read|reads|allow|allows|allowed|add|adds|added|spend|spends|spent|grow|grows|grew|open|opens|opened|walk|walks|walked|win|wins|won|offer|offers|offered|remember|remembers|remembered|love|loves|loved|consider|considers|considered|appear|appears|appeared|buy|buys|bought|wait|waits|waited|serve|serves|served|die|dies|died|send|sends|sent|expect|expects|expected|build|builds|built|stay|stays|stayed|fall|falls|fell|cut|cuts|reach|reaches|reached|kill|kills|killed|remain|remains|remained|suggest|suggests|suggested|raise|raises|raised|pass|passes|passed|sell|sells|sold|require|requires|required|report|reports|reported|decide|decides|decided|pull|pulls|pulled)\b/i.test(
      sentence,
    );

  if (wordCount < 4 && !hasVerbLike) return true;
  if (endsWithCommaOrDash) return true;
  if (!endsWithTerminal && startsLowercase && wordCount < 8) return true;

  return false;
}

export function buildPhraseKey(words: string[]): string {
  return words.join(" ");
}

export function extractSentenceStarter(sentence: string): string | null {
  const words = extractWords(sentence);
  if (words.length < 2) return null;

  const starterLength = Math.min(4, words.length);
  return buildPhraseKey(words.slice(0, starterLength));
}
