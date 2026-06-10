import { NextResponse } from "next/server";
import { createMiddlewareClient } from "@/lib/middleware/client";

export async function GET() {
  try {
    const client = createMiddlewareClient();
    const leads = await client.listObjects("lead");
    return NextResponse.json({ leads });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to list leads" },
      { status: 500 },
    );
  }
}
