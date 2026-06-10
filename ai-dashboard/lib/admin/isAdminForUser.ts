import type { SupabaseClient, User } from "@supabase/supabase-js";

export async function isAdminForUser(
  supabase: SupabaseClient,
  user: Pick<User, "id" | "email">,
): Promise<boolean> {
  const { data: byUserId } = await supabase
    .from("admin_users")
    .select("user_id")
    .eq("user_id", user.id)
    .maybeSingle();

  if (byUserId) {
    return true;
  }

  if (!user.email) {
    return false;
  }

  const { data: byEmail } = await supabase
    .from("admin_users")
    .select("user_id")
    .ilike("email", user.email)
    .maybeSingle();

  return Boolean(byEmail);
}
