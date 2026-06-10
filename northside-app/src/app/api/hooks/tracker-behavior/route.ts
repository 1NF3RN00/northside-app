import { NextResponse } from "next/server";
import { synthesizeLead } from "@/lib/orchestration/synthesis";

export async function POST(request: Request) {
  const secret = request.headers.get("x-tracker-webhook-secret");
  const expected = process.env.TRACKER_WEBHOOK_SECRET;

  if (!expected || secret !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = (await request.json()) as {
    middlewareLeadId?: string;
    traceId?: string;
    memoryId?: string;
  };

  if (!body.middlewareLeadId) {
    return NextResponse.json({ error: "middlewareLeadId required" }, { status: 400 });
  }

  await synthesizeLead(body.middlewareLeadId);

  return NextResponse.json({
    ok: true,
    middlewareLeadId: body.middlewareLeadId,
    traceId: body.traceId,
    memoryId: body.memoryId,
  });
}
