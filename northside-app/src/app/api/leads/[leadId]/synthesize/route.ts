import { NextResponse } from "next/server";
import { createMiddlewareClient } from "@/lib/middleware/client";
import { synthesizeLead } from "@/lib/orchestration/synthesis";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ leadId: string }> },
) {
  try {
    const { leadId } = await params;
    await synthesizeLead(leadId);
    const client = createMiddlewareClient();
    const profile = await client.getLeadProfile(leadId);
    return NextResponse.json(profile);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Synthesis failed" },
      { status: 500 },
    );
  }
}
