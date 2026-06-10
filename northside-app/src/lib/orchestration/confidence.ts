const WEIGHTS = {
  website_behavior: 0.4,
  form_submissions: 0.2,
  social_interests: 0.1,
  job_income: 0.15,
  past_communications: 0.15,
} as const;

export type ConfidenceInputs = Partial<Record<keyof typeof WEIGHTS, number>>;

export function computeConfidence(inputs: ConfidenceInputs): {
  score: number;
  contributors: Record<string, number>;
} {
  const contributors: Record<string, number> = {};
  let score = 0;

  for (const [key, weight] of Object.entries(WEIGHTS)) {
    const signal = key as keyof typeof WEIGHTS;
    const value = Math.min(1, Math.max(0, inputs[signal] ?? 0));
    const contribution = value * weight;
    contributors[signal] = Math.round(contribution * 100) / 100;
    score += contribution;
  }

  return { score: Math.round(score * 100) / 100, contributors };
}
