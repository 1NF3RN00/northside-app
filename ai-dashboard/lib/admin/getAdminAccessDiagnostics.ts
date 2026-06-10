import { supabase } from "@/lib/supabase";

export interface AdminAccessLookupResult {
  matched: boolean;
  error: string | null;
  errorCode: string | null;
}

export interface AdminAccessDiagnostics {
  isAdmin: boolean;
  authenticated: boolean;
  session: {
    userId: string | null;
    email: string | null;
    emailConfirmedAt: string | null;
  };
  lookupByUserId: AdminAccessLookupResult;
  lookupByEmail: AdminAccessLookupResult;
  hints: string[];
}

function buildHints(
  session: AdminAccessDiagnostics["session"],
  lookupByUserId: AdminAccessLookupResult,
  lookupByEmail: AdminAccessLookupResult,
  isAdmin: boolean,
): string[] {
  if (isAdmin) return [];

  const hints: string[] = [];

  if (!session.userId) {
    hints.push("No active Supabase session was found. Sign out and sign in again.");
    return hints;
  }

  const hasQueryError =
    lookupByUserId.error !== null || lookupByEmail.error !== null;

  if (hasQueryError) {
    hints.push(
      "The admin_users lookup returned an error. Check Supabase logs and confirm RLS policies allow authenticated users to read their own admin row.",
    );
    if (
      lookupByUserId.error?.includes("does not exist") ||
      lookupByEmail.error?.includes("does not exist")
    ) {
      hints.push(
        "The query referenced a column that is not on public.admin_users. This table should expose at least user_id and email.",
      );
    }
  } else if (!lookupByUserId.matched && !lookupByEmail.matched) {
    hints.push(
      "No matching admin_users row was returned. If you added yourself in the Supabase table editor, confirm public.admin_users.user_id equals your auth user ID exactly (not just email).",
    );
    hints.push(
      "If RLS is enabled on admin_users, run the migration supabase/migrations/20260527120000_admin_users_rls.sql so signed-in users can verify their own admin row.",
    );
  }

  if (!lookupByUserId.matched && lookupByEmail.matched) {
    hints.push(
      "A row matched by email but not by user_id. Update admin_users.user_id to your auth user ID so lookups stay consistent.",
    );
  }

  if (lookupByUserId.matched && !lookupByEmail.matched && session.email) {
    hints.push(
      "A row matched by user_id but not by email. Consider updating admin_users.email to match your signed-in email.",
    );
  }

  if (!session.email) {
    hints.push(
      "Your auth account has no email on the session JWT. Admin verification falls back to user_id only.",
    );
  }

  return hints;
}

export async function getAdminAccessDiagnostics(): Promise<AdminAccessDiagnostics> {
  const {
    data: { user },
    error: sessionError,
  } = await supabase.auth.getUser();

  if (sessionError || !user) {
    return {
      isAdmin: false,
      authenticated: false,
      session: {
        userId: null,
        email: null,
        emailConfirmedAt: null,
      },
      lookupByUserId: {
        matched: false,
        error: sessionError?.message ?? "No authenticated user.",
        errorCode: sessionError?.code ?? null,
      },
      lookupByEmail: {
        matched: false,
        error: null,
        errorCode: null,
      },
      hints: ["Sign in to verify administrator access."],
    };
  }

  const session = {
    userId: user.id,
    email: user.email ?? null,
    emailConfirmedAt: user.email_confirmed_at ?? null,
  };

  const { data: byUserId, error: userIdError } = await supabase
    .from("admin_users")
    .select("user_id, email")
    .eq("user_id", user.id)
    .maybeSingle();

  const lookupByUserId: AdminAccessLookupResult = {
    matched: Boolean(byUserId),
    error: userIdError?.message ?? null,
    errorCode: userIdError?.code ?? null,
  };

  let lookupByEmail: AdminAccessLookupResult = {
    matched: false,
    error: null,
    errorCode: null,
  };

  if (user.email) {
    const { data: byEmail, error: emailError } = await supabase
      .from("admin_users")
      .select("user_id, email")
      .ilike("email", user.email)
      .maybeSingle();

    lookupByEmail = {
      matched: Boolean(byEmail),
      error: emailError?.message ?? null,
      errorCode: emailError?.code ?? null,
    };
  } else {
    lookupByEmail = {
      matched: false,
      error: "Session has no email claim; skipped email lookup.",
      errorCode: null,
    };
  }

  const isAdmin = lookupByUserId.matched || lookupByEmail.matched;

  return {
    isAdmin,
    authenticated: true,
    session,
    lookupByUserId,
    lookupByEmail,
    hints: buildHints(session, lookupByUserId, lookupByEmail, isAdmin),
  };
}
