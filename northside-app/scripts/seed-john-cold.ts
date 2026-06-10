import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { config } from "dotenv";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
config({ path: join(root, ".env.local") });

import { createMiddlewareClient } from "../src/lib/middleware/client";
import { synthesizeLead } from "../src/lib/orchestration/synthesis";

async function main() {
  const client = createMiddlewareClient();
  console.log("Seeding John Cold fixture...");

  const lead = await client.createObject({
    objectType: "lead",
    name: "John Cold",
    status: "qualified",
    metadata: {
      email: "johnc1227@gmail.com",
      phone: "+12038462251",
      address: "828 Deer Run Rd, Bethany, CT",
      source: "website_form",
    },
  });

  const competitors = await Promise.all(
    [
      { name: "Amity Used Cars", address: "Woodbridge, CT" },
      { name: "Vino's Motors", address: "East Haven, CT" },
      { name: "Branbone Chevrolet", address: "Milford, CT" },
    ].map((c) =>
      client.createObject({
        objectType: "competitor",
        name: c.name,
        status: "active",
        metadata: { address: c.address },
      }),
    ),
  );

  const rav4 = await client.createObject({
    objectType: "listing",
    name: "Toyota RAV4",
    status: "available",
    metadata: { price: 29995, mpgCity: 27, mpgHwy: 35, thirdRow: false, cargoSpace: "medium" },
  });

  await client.createObject({
    objectType: "listing",
    name: "Toyota Highlander",
    status: "available",
    metadata: { price: 34995, mpgCity: 22, mpgHwy: 29, thirdRow: true, cargoSpace: "large" },
  });

  const grandHighlander = await client.createObject({
    objectType: "competitor_listing",
    name: "Toyota Grand Highlander @ Branbone",
    status: "available",
    metadata: {
      competitorId: competitors[2]!.objectId,
      price: 45995,
      mpgCity: 24,
      mpgHwy: 31,
      thirdRow: true,
      cargoSpace: "large",
    },
  });

  await client.ingestAndWait({
    title: "Enrichment identity — John Cold",
    sourceLabel: "northside-enrichment",
    content: JSON.stringify({
      northside: { leadId: lead.objectId, signalType: "enrichment_identity", sourceKey: "reverse-lookup-v1" },
      age: 46,
      job: "High School Teacher",
      employer: "West Haven High School",
      married: "Melissa Cold",
      hasChildren: true,
      interests: ["fishing"],
      householdIncomeEstimate: 181000,
    }),
  });

  await client.createLink(lead.objectId, rav4.objectId, "viewed");
  await client.createLink(lead.objectId, grandHighlander.objectId, "threatens");

  await synthesizeLead(lead.objectId);

  const state = {
    leadId: lead.objectId,
    competitorIds: competitors.map((c) => c.objectId),
    seededAt: new Date().toISOString(),
  };

  const stateDir = join(root, "scripts");
  mkdirSync(stateDir, { recursive: true });
  writeFileSync(join(stateDir, ".seed-state.json"), JSON.stringify(state, null, 2));

  console.log("Done. Lead ID:", lead.objectId);
  console.log("Open: http://localhost:3001/leads/" + lead.objectId);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
