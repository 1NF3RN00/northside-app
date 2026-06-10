import Link from "next/link";
import { createMiddlewareClient } from "@/lib/middleware/client";

export default async function CompetitorsPage() {
  let competitors: Awaited<ReturnType<ReturnType<typeof createMiddlewareClient>["listObjects"]>> = [];
  let error: string | null = null;

  try {
    const client = createMiddlewareClient();
    competitors = await client.listObjects("competitor");
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load competitors";
  }

  return (
    <main className="mx-auto max-w-4xl flex-1 px-6 py-12">
      <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-300">
        ← Command
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-100">Competitors</h1>
      <p className="mt-1 text-sm text-zinc-500">Stub — observation deltas on day 2</p>

      {error && (
        <p className="mt-4 text-sm text-red-400">{error}</p>
      )}

      <ul className="mt-6 space-y-2">
        {competitors.map((c) => (
          <li
            key={c.objectId}
            className="rounded-lg border border-zinc-800 px-4 py-3 text-sm text-zinc-300"
          >
            {c.name}
            {c.metadata.address != null && (
              <span className="ml-2 text-zinc-600">· {String(c.metadata.address)}</span>
            )}
          </li>
        ))}
      </ul>
    </main>
  );
}
