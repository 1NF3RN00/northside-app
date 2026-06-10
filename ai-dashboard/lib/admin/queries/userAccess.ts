import type { UserAccessRow } from "@/lib/admin/types";
import { getServiceClient } from "@/lib/admin/getServiceClient";

export async function setUserAccessApproval(
  params: {
    accessId?: string | null;
    userId?: string | null;
    email?: string | null;
  },
  action: "approve" | "reject",
  adminEmail: string,
): Promise<UserAccessRow> {
  if (params.accessId) {
    return action === "approve"
      ? approveUserAccess(params.accessId, adminEmail)
      : rejectUserAccess(params.accessId);
  }

  const email = params.email?.trim();

  if (!email) {
    throw new Error("An email is required to create an access record.");
  }

  const supabase = getServiceClient();
  const now = new Date().toISOString();
  const approved = action === "approve";

  const { data, error } = await supabase
    .from("user_access")
    .upsert(
      {
        email,
        user_id: params.userId ?? null,
        approved,
        status: approved ? "approved" : "rejected",
        approved_at: approved ? now : null,
        approved_by: approved ? adminEmail : null,
        updated_at: now,
      },
      { onConflict: "email" },
    )
    .select(
      "id, email, user_id, approved, status, created_at, approved_at, approved_by",
    )
    .single();

  if (error) {
    throw error;
  }

  return data as UserAccessRow;
}

export async function fetchAllUserAccess(): Promise<UserAccessRow[]> {
  const supabase = getServiceClient();

  const { data, error } = await supabase
    .from("user_access")
    .select(
      "id, email, user_id, approved, status, created_at, approved_at, approved_by",
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as UserAccessRow[];
}

export async function fetchPendingUserAccess(): Promise<UserAccessRow[]> {
  const supabase = getServiceClient();

  const { data, error } = await supabase
    .from("user_access")
    .select(
      "id, email, user_id, approved, status, created_at, approved_at, approved_by",
    )
    .or("approved.eq.false,status.eq.pending")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return (data ?? []) as UserAccessRow[];
}

export async function approveUserAccess(
  id: string,
  adminEmail: string,
): Promise<UserAccessRow> {
  const supabase = getServiceClient();
  const now = new Date().toISOString();

  const { data, error } = await supabase
    .from("user_access")
    .update({
      approved: true,
      status: "approved",
      approved_at: now,
      approved_by: adminEmail,
      updated_at: now,
    })
    .eq("id", id)
    .select(
      "id, email, user_id, approved, status, created_at, approved_at, approved_by",
    )
    .single();

  if (error) {
    throw error;
  }

  return data as UserAccessRow;
}

export async function rejectUserAccess(id: string): Promise<UserAccessRow> {
  const supabase = getServiceClient();
  const now = new Date().toISOString();

  const { data, error } = await supabase
    .from("user_access")
    .update({
      approved: false,
      status: "rejected",
      updated_at: now,
    })
    .eq("id", id)
    .select(
      "id, email, user_id, approved, status, created_at, approved_at, approved_by",
    )
    .single();

  if (error) {
    throw error;
  }

  return data as UserAccessRow;
}
