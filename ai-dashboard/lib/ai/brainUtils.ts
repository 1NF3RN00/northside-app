/**
 * Brain system types and utilities
 *
 * Purpose: Operational memory architecture for the intelligence core.
 */

export interface BrainMemoryField {
  id: string;
  label: string;
  value: string;
  icon?: string;
  tier: "primary" | "secondary" | "passive";
  required?: boolean;
}

export interface ConnectedSystem {
  id: string;
  name: string;
  route: string;
  status: "active" | "configured" | "pending";
  description: string;
}

export function computeMemoryCompleteness(fields: BrainMemoryField[]): number {
  if (fields.length === 0) return 0;

  const weighted = fields.map((field) => {
    const filled = field.value.trim().length > 0;
    const weight =
      field.tier === "primary" ? 3 : field.tier === "secondary" ? 2 : 1;
    return filled ? weight : 0;
  });

  const maxWeight = fields.reduce((sum, field) => {
    const weight =
      field.tier === "primary" ? 3 : field.tier === "secondary" ? 2 : 1;
    return sum + weight;
  }, 0);

  const score = weighted.reduce<number>((a, b) => a + b, 0);
  return Math.round((score / maxWeight) * 100);
}

export function countConfiguredFields(fields: BrainMemoryField[]): number {
  return fields.filter((f) => f.value.trim().length > 0).length;
}
