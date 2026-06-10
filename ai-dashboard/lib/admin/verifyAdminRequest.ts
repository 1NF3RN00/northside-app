import { createClient, type User } from "@supabase/supabase-js";

import { isAdminForUser } from "@/lib/admin/isAdminForUser";
import { createClient as createServerClient } from "@/lib/supabase/server";

function getSupabaseUrl() {
  return process.env.NEXT_PUBLIC_SUPABASE_URL!;
}

function getAnonKey() {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
}

function getServiceRoleKey() {
  return process.env.SUPABASE_SERVICE_ROLE_KEY!;
}

export async function getUserFromBearerToken(
  authorization: string | null,
): Promise<User | null> {
  if (!authorization?.startsWith("Bearer ")) return null;

  const token = authorization.slice("Bearer ".length).trim();
  if (!token) return null;

  const supabase = createClient(getSupabaseUrl(), getAnonKey());
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);

  if (error || !user) return null;
  return user;
}

export async function isAdminUser(user: User): Promise<boolean> {
  const serviceRoleKey = getServiceRoleKey();

  if (!serviceRoleKey) {
    return false;
  }

  const supabase = createClient(getSupabaseUrl(), serviceRoleKey);
  return isAdminForUser(supabase, user);
}

export async function verifyAdminRequest(
  request: Request,
): Promise<{ user: User } | { error: string; status: number }> {
  const supabase = await createServerClient();
  const {
    data: { user: cookieUser },
    error: cookieError,
  } = await supabase.auth.getUser();

  if (cookieUser && !cookieError) {
    const isAdmin = await isAdminForUser(supabase, cookieUser);

    if (isAdmin) {
      return { user: cookieUser };
    }
  }

  const bearerUser = await getUserFromBearerToken(
    request.headers.get("Authorization"),
  );

  const user = bearerUser ?? cookieUser;

  if (!user) {
    return { error: "Unauthorized", status: 401 };
  }

  if (bearerUser) {
    const isAdmin = await isAdminUser(bearerUser);

    if (!isAdmin) {
      return { error: "Forbidden", status: 403 };
    }

    return { user: bearerUser };
  }

  const isAdmin = await isAdminUser(user);

  if (!isAdmin) {
    return { error: "Forbidden", status: 403 };
  }

  return { user };
}
