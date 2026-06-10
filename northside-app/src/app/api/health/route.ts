import { NextResponse } from "next/server";
import { createMiddlewareClient } from "@/lib/middleware/client";

export async function GET() {
  try {
    const client = createMiddlewareClient();
    const worker = await client.healthWorker();
    return NextResponse.json({ ok: true, middleware: { worker } });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Unknown error" },
      { status: 503 },
    );
  }
}
