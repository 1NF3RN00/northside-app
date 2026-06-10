import Link from "next/link";

async function getHealth() {
  try {
    const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3001";
    const res = await fetch(`${base}/api/health`, { cache: "no-store" });
    return res.json();
  } catch {
    return { ok: false };
  }
}

export default async function HomePage() {
  const health = await getHealth();

  return (
    <main className="mx-auto max-w-3xl flex-1 px-6 py-12">
      <p className="text-sm font-medium uppercase tracking-widest text-emerald-500">
        Northside
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-zinc-100">Command</h1>
      <p className="mt-2 text-zinc-400">
        Host orchestration — live middleware data. UI polish comes later.
      </p>

      <div className="mt-8 rounded-lg border border-zinc-800 bg-zinc-950 p-4">
        <p className="text-sm text-zinc-500">Middleware</p>
        <p className={`mt-1 font-mono text-sm ${health.ok ? "text-emerald-400" : "text-red-400"}`}>
          {health.ok ? "reachable" : "not configured — set .env.local"}
        </p>
      </div>

      <nav className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/leads"
          className="rounded-lg bg-emerald-900 px-4 py-2 text-sm font-medium text-emerald-100 hover:bg-emerald-800"
        >
          Leads
        </Link>
        <Link
          href="/competitors"
          className="rounded-lg border border-zinc-700 px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-900"
        >
          Competitors
        </Link>
      </nav>

      <p className="mt-10 text-xs text-zinc-600">
        First run: copy .env.example → .env.local, start semantic-core api+worker, then{" "}
        <code className="text-zinc-500">npm run seed:john-cold</code>
      </p>
    </main>
  );
}
