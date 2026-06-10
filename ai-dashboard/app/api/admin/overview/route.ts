import { NextResponse } from "next/server";

import type { AdminOverview } from "@/lib/admin";
import { getServiceClient } from "@/lib/admin/getServiceClient";
import { verifyAdminRequest } from "@/lib/admin/verifyAdminRequest";

export async function GET(request: Request) {
  const auth = await verifyAdminRequest(request);

  if ("error" in auth) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const supabase = getServiceClient();

  const [
    { data: businesses, error: businessesError },
    { count: conversationCount, error: conversationsError },
    { data: admins, error: adminsError },
  ] = await Promise.all([
    supabase
      .from("businesses")
      .select("id, business_name, industry, phone, user_id, updated_at")
      .order("updated_at", { ascending: false })
      .limit(50),
    supabase
      .from("chatbot_conversations")
      .select("id", { count: "exact", head: true }),
    supabase
      .from("admin_users")
      .select("user_id, email")
      .order("email", { ascending: true }),
  ]);

  if (businessesError || conversationsError || adminsError) {
    console.error("Admin overview error:", {
      businessesError,
      conversationsError,
      adminsError,
    });

    return NextResponse.json(
      { error: "Failed to load admin overview." },
      { status: 500 },
    );
  }

  const overview: AdminOverview = {
    totals: {
      businesses: businesses?.length ?? 0,
      conversations: conversationCount ?? 0,
      admins: admins?.length ?? 0,
    },
    admins: admins ?? [],
    businesses: businesses ?? [],
  };

  return NextResponse.json(overview);
}
