import Link from "next/link";
import { createMiddlewareClient } from "@/lib/middleware/client";

export default async function LeadsPage() {
  let leads: Awaited<ReturnType<MiddlewareClient["listObjects"]>> = [];
  let error: string | null = null;

  try {
    const client = createMiddlewareClient();
    leads = await client.listObjects("lead");
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load leads";
  }

  return (
    <main className="mx-auto max-w-4xl flex-1 px-6 py-12">
      <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-300">
        ← Command
      </Link>
      <h1 className="mt-4 text-2xl font-semibold text-zinc-100">Leads</h1>

      {error && (
        <p className="mt-4 rounded-lg border border-red-900 bg-red-950/50 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}

      <ul className="mt-6 divide-y divide-zinc-800 rounded-lg border border-zinc-800">
        {leads.length === 0 && !error && (
          <li className="px-4 py-8 text-center text-sm text-zinc-500">
            No leads. Run <code className="text-zinc-400">npm run seed:john-cold</code>
          </li>
        )}
        {leads.map((lead) => (
          <li key={lead.objectId}>
            <Link
              href={`/leads/${lead.objectId}`}
              className="flex items-center justify-between px-4 py-4 hover:bg-zinc-900/50"
            >
              <div>
                <p className="font-medium text-zinc-200">{lead.name}</p>
                <p className="text-sm text-zinc-500">
                  {String(lead.metadata.email ?? "no email")} · {lead.status}
                </p>
              </div>
              <span className="font-mono text-xs text-zinc-600">{lead.objectId.slice(0, 8)}…</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

type MiddlewareClient = ReturnType<typeof createMiddlewareClient>;
