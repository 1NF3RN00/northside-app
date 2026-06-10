import { createMiddlewareClient } from "../middleware/client";
import { computeConfidence } from "./confidence";

interface ListingRow {
  vehicle: string;
  price: number;
  thirdRow?: boolean;
  mpgCity?: number;
  mpgHwy?: number;
  cargoSpace?: string;
  reason?: string;
}

const DEMO_BEHAVIOR = {
  mostViewed: ["Toyota RAV4", "Chevrolet Equinox", "Mazda CX-90"],
  timeOnPages: { "Toyota RAV4": 2580, Financing: 900, "Chevrolet Equinox": 720 },
  visitDates: ["2026-06-08", "2026-06-05", "2026-05-10"],
  totalTimeMinutes: 62,
  formSubmissions: ["updates"],
};

const DEMO_LISTINGS: ListingRow[] = [
  { vehicle: "Toyota RAV4", price: 29995, thirdRow: false, mpgCity: 27, mpgHwy: 35, cargoSpace: "medium" },
  { vehicle: "Honda CR-V", price: 31500, thirdRow: false, mpgCity: 28, mpgHwy: 34, cargoSpace: "medium" },
  { vehicle: "Chevrolet Equinox", price: 25995, thirdRow: false, mpgCity: 26, mpgHwy: 31, cargoSpace: "medium" },
  { vehicle: "Subaru Forester", price: 27500, thirdRow: false, mpgCity: 26, mpgHwy: 33, cargoSpace: "medium" },
  { vehicle: "Mazda CX-90", price: 43500, thirdRow: true, mpgCity: 24, mpgHwy: 30, cargoSpace: "medium" },
  { vehicle: "Toyota Highlander", price: 34995, thirdRow: true, mpgCity: 22, mpgHwy: 29, cargoSpace: "large" },
];

function rankDemographic(listings: ListingRow[]): ListingRow[] {
  return [...listings]
    .filter((l) => l.thirdRow)
    .sort((a, b) => (b.mpgCity ?? 0) - (a.mpgCity ?? 0) || a.price - b.price)
    .slice(0, 5)
    .map((l, i) => ({
      ...l,
      reason:
        i === 0
          ? "Best balance of third row, MPG, and price for family commuter"
          : "Strong family SUV option",
    }));
}

function rankBehavior(listings: ListingRow[], mostViewed: string[]): ListingRow[] {
  const order = mostViewed;
  const ranked = order
    .map((name) => listings.find((l) => l.vehicle === name))
    .filter((l): l is ListingRow => Boolean(l));

  const extras = listings
    .filter((l) => !order.includes(l.vehicle) && !l.thirdRow)
    .sort((a, b) => a.price - b.price);

  return [...ranked, ...extras].slice(0, 5).map((l, i) => ({
    ...l,
    reason:
      i === 0
        ? "Closest match to website behavior"
        : i === 1
          ? "Nearly identical use case"
          : "Already viewed on site",
  }));
}

export async function synthesizeLead(leadId: string): Promise<void> {
  const client = createMiddlewareClient();
  const profile = await client.getLeadProfile(leadId);

  const behavior = profile.conclusions.website_behavior_summary?.content as
    | { mostViewed?: string[] }
    | undefined;
  const hasBehavior = Boolean(behavior?.mostViewed?.length);
  const topFive = hasBehavior
    ? rankBehavior(DEMO_LISTINGS, behavior!.mostViewed!)
    : rankDemographic(DEMO_LISTINGS);

  const sourceKey = hasBehavior ? "behavior-synthesis" : "demographic-synthesis";

  await client.ingestAndWait({
    title: `Vehicle preference — ${profile.object.name}`,
    sourceLabel: "northside-synthesis",
    content: JSON.stringify({
      northside: {
        leadId,
        signalType: "vehicle_preference",
        sourceKey,
        confidence: hasBehavior ? 0.91 : 0.72,
      },
      topFive,
      mostViewed: behavior?.mostViewed ?? [],
      mode: hasBehavior ? "behavior" : "demographic",
    }),
  });

  const confidence = computeConfidence({
    website_behavior: hasBehavior ? 0.95 : 0,
    form_submissions: hasBehavior ? 0.8 : 0.2,
    social_interests: 0.7,
    job_income: 0.65,
    past_communications: profile.conclusions.inbox_summary ? 0.5 : 0,
  });

  await client.ingestAndWait({
    title: `Confidence — vehicle preference`,
    sourceLabel: "northside-synthesis",
    content: JSON.stringify({
      northside: {
        leadId,
        signalType: "confidence_snapshot",
        sourceKey: `confidence-${sourceKey}`,
      },
      targetSignalType: "vehicle_preference",
      score: confidence.score,
      contributors: confidence.contributors,
    }),
  });

  const narrativeVehicle = topFive[0];
  if (narrativeVehicle) {
    await client.ingestAndWait({
      title: `Sales narrative — ${narrativeVehicle.vehicle}`,
      sourceLabel: "northside-synthesis",
      content: JSON.stringify({
        northside: {
          leadId,
          signalType: "sales_narrative",
          sourceKey: `narrative-${sourceKey}`,
        },
        vehicle: narrativeVehicle.vehicle,
        price: narrativeVehicle.price,
        narrative: `The ${narrativeVehicle.vehicle} is exceptionally reliable and versatile at $${narrativeVehicle.price.toLocaleString()}. ${narrativeVehicle.reason}.`,
      }),
    });
  }
}

export async function ingestBehaviorFlip(leadId: string): Promise<void> {
  const client = createMiddlewareClient();
  await client.ingestAndWait({
    title: "Website behavior — John Cold",
    sourceLabel: "northside-website-analytics",
    content: JSON.stringify({
      northside: {
        leadId,
        signalType: "website_behavior_summary",
        sourceKey: "demo-behavior-flip",
        confidence: 0.91,
      },
      ...DEMO_BEHAVIOR,
    }),
  });
  await synthesizeLead(leadId);
}
