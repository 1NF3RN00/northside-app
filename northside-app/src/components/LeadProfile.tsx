"use client";

import { useState } from "react";
import type { ObjectProfile } from "@/lib/middleware/types";
import { ConclusionCard } from "./ConclusionCard";
import { ConfidenceBar } from "./ConfidenceBar";

export function LeadProfile({
  initialProfile,
}: {
  initialProfile: ObjectProfile;
}) {
  const [profile, setProfile] = useState(initialProfile);
  const [loading, setLoading] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const leadId = profile.object.objectId;
  const confidence = profile.confidenceBySignal?.vehiclePreferenceConfidence;

  async function runAction(action: "synthesize" | "behavior-flip") {
    setLoading(action);
    setError(null);
    try {
      const path =
        action === "synthesize"
          ? `/api/leads/${leadId}/synthesize`
          : `/api/leads/${leadId}/behavior-flip`;
      const res = await fetch(path, { method: "POST" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Request failed");
      setProfile(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Action failed");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-zinc-100">{profile.object.name}</h1>
          <p className="mt-1 font-mono text-sm text-zinc-500">{leadId}</p>
          <dl className="mt-3 flex flex-wrap gap-4 text-sm text-zinc-400">
            {profile.object.metadata.email != null && (
              <div>
                <span className="text-zinc-600">email </span>
                {String(profile.object.metadata.email)}
              </div>
            )}
            {profile.object.metadata.phone != null && (
              <div>
                <span className="text-zinc-600">phone </span>
                {String(profile.object.metadata.phone)}
              </div>
            )}
            <div>
              <span className="text-zinc-600">status </span>
              {profile.object.status}
            </div>
          </dl>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => runAction("synthesize")}
            disabled={loading !== null}
            className="rounded-lg bg-zinc-800 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-700 disabled:opacity-50"
          >
            {loading === "synthesize" ? "Synthesizing…" : "Re-synthesize"}
          </button>
          <button
            type="button"
            onClick={() => runAction("behavior-flip")}
            disabled={loading !== null}
            className="rounded-lg bg-emerald-900 px-3 py-2 text-sm text-emerald-200 hover:bg-emerald-800 disabled:opacity-50"
          >
            {loading === "behavior-flip" ? "Flipping…" : "Simulate behavior flip"}
          </button>
        </div>
      </header>

      {error && (
        <p className="rounded-lg border border-red-900 bg-red-950/50 px-4 py-2 text-sm text-red-300">
          {error}
        </p>
      )}

      {confidence && (
        <ConfidenceBar
          label="Vehicle preference confidence"
          score={confidence.score}
          contributors={confidence.contributors}
        />
      )}

      {profile.links.length > 0 && (
        <section>
          <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-zinc-500">
            Links
          </h2>
          <ul className="space-y-2">
            {profile.links.map((link) => (
              <li
                key={link.linkId}
                className="flex items-center gap-3 rounded-lg border border-zinc-800 px-3 py-2 text-sm"
              >
                <span className="rounded bg-zinc-800 px-2 py-0.5 font-mono text-xs text-amber-400">
                  {link.linkType}
                </span>
                <span className="text-zinc-300">{link.targetName}</span>
                <span className="text-zinc-600">({link.targetObjectType})</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section>
        <h2 className="mb-3 text-sm font-medium uppercase tracking-wide text-zinc-500">
          Conclusions
        </h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {Object.values(profile.conclusions).map((c) => (
            <ConclusionCard
              key={c.memoryId}
              signalType={c.signalType}
              title={c.title}
              version={c.version}
              content={c.content}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
