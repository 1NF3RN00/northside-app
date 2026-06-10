import { NextResponse } from "next/server";

import { fetchBusinessUsers } from "@/lib/admin/queries/businessUsers";
import { verifyAdminRequest } from "@/lib/admin/verifyAdminRequest";

export async function GET(request: Request) {
  const auth = await verifyAdminRequest(request);

  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  try {
    const users = await fetchBusinessUsers({ pendingOnly: true });
    return NextResponse.json({ users });
  } catch (error) {
    console.error("Pending users error:", error);
    return NextResponse.json(
      { error: "Failed to load pending users." },
      { status: 500 },
    );
  }
}
