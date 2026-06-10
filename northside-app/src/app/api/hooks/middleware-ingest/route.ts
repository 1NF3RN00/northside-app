import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  console.info("[middleware-ingest]", body);
  return NextResponse.json({ received: true });
}
