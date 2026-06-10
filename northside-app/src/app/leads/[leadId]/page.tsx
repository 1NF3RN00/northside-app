import Link from "next/link";
import { LeadProfile } from "@/components/LeadProfile";
import { createMiddlewareClient } from "@/lib/middleware/client";

export default async function LeadDetailPage({
  params,
}: {
  params: Promise<{ leadId: string }>;
}) {
  const { leadId } = await params;
  let profile = null;
  let error: string | null = null;

  try {
    const client = createMiddlewareClient();
    profile = await client.getLeadProfile(leadId);
  } catch (e) {
    error = e instanceof Error ? e.message : "Failed to load profile";
  }

  return (
    <main className="mx-auto max-w-5xl flex-1 px-6 py-12">
      <Link href="/leads" className="text-sm text-zinc-500 hover:text-zinc-300">
        ← Leads
      </Link>
      {error && (
        <p className="mt-4 rounded-lg border border-red-900 bg-red-950/50 px-4 py-3 text-sm text-red-300">
          {error}
        </p>
      )}
      {profile && (
        <div className="mt-6">
          <LeadProfile initialProfile={profile} />
        </div>
      )}
    </main>
  );
}
