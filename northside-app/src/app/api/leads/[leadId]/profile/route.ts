import { NextResponse } from "next/server";
import { createMiddlewareClient } from "@/lib/middleware/client";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ leadId: string }> },
) {
  try {
    const { leadId } = await params;
    const client = createMiddlewareClient();
    const profile = await client.getLeadProfile(leadId);
    return NextResponse.json(profile);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load profile" },
      { status: 500 },
    );
  }
}
