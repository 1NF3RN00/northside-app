import type { User } from "@supabase/supabase-js";

import type {
  AdminBusinessUser,
  UserAccessRow,
  UserAccessStatus,
} from "@/lib/admin/types";
import { getServiceClient } from "@/lib/admin/getServiceClient";

type BusinessRow = {
  id: string;
  business_name?: string | null;
  user_id?: string | null;
  updated_at?: string | null;
  [key: string]: unknown;
};

function pickString(row: Record<string, unknown>, keys: string[]): string | null {
  for (const key of keys) {
    const value = row[key];
    if (typeof value === "string" && value.trim()) {
      return value.trim();
    }
  }

  return null;
}

function getAuthDisplayName(user: User): string | null {
  const metadata = user.user_metadata ?? {};

  return (
    pickString(metadata, ["full_name", "name", "display_name"]) ??
    pickString(metadata, ["user_name"])
  );
}

async function fetchAuthProfiles(
  userIds: string[],
): Promise<Map<string, { email: string | null; userName: string | null }>> {
  const profiles = new Map<
    string,
    { email: string | null; userName: string | null }
  >();

  if (userIds.length === 0) {
    return profiles;
  }

  const supabase = getServiceClient();
  const remaining = new Set(userIds);
  let page = 1;

  while (remaining.size > 0) {
    const { data, error } = await supabase.auth.admin.listUsers({
      page,
      perPage: 200,
    });

    if (error) {
      throw error;
    }

    for (const user of data.users) {
      if (!remaining.has(user.id)) {
        continue;
      }

      profiles.set(user.id, {
        email: user.email ?? null,
        userName: getAuthDisplayName(user),
      });
      remaining.delete(user.id);
    }

    if (data.users.length < 200) {
      break;
    }

    page += 1;
  }

  for (const userId of remaining) {
    const { data, error } = await supabase.auth.admin.getUserById(userId);

    if (error || !data.user) {
      continue;
    }

    profiles.set(userId, {
      email: data.user.email ?? null,
      userName: getAuthDisplayName(data.user),
    });
  }

  return profiles;
}

async function fetchUserAccessRows(): Promise<UserAccessRow[]> {
  const supabase = getServiceClient();

  const { data, error } = await supabase
    .from("user_access")
    .select(
      "id, email, user_id, approved, status, created_at, approved_at, approved_by",
    );

  if (error) {
    console.warn("user_access lookup unavailable:", error.message);
    return [];
  }

  return (data ?? []) as UserAccessRow[];
}

function resolveAccessRow(
  userId: string | null | undefined,
  email: string | null,
  accessByUserId: Map<string, UserAccessRow>,
  accessByEmail: Map<string, UserAccessRow>,
): UserAccessRow | null {
  if (userId && accessByUserId.has(userId)) {
    return accessByUserId.get(userId) ?? null;
  }

  if (email && accessByEmail.has(email.toLowerCase())) {
    return accessByEmail.get(email.toLowerCase()) ?? null;
  }

  return null;
}

function mapBusinessUser(
  business: BusinessRow,
  authProfile: { email: string | null; userName: string | null } | null,
  access: UserAccessRow | null,
): AdminBusinessUser {
  const userName =
    pickString(business, ["user_name", "owner_name", "contact_name", "name"]) ??
    authProfile?.userName ??
    null;

  const email =
    pickString(business, ["email", "contact_email", "user_email"]) ??
    authProfile?.email ??
    null;

  return {
    businessId: business.id,
    userId: business.user_id ?? null,
    userName,
    businessName: business.business_name ?? null,
    email,
    accessId: access?.id ?? null,
    approved: access?.approved ?? false,
    status: access?.status ?? "none",
    createdAt: access?.created_at ?? null,
    updatedAt: business.updated_at ?? null,
  };
}

export async function fetchBusinessUsers(
  options: { pendingOnly?: boolean } = {},
): Promise<AdminBusinessUser[]> {
  const supabase = getServiceClient();

  const { data: businesses, error: businessesError } = await supabase
    .from("businesses")
    .select("*")
    .order("updated_at", { ascending: false });

  if (businessesError) {
    throw businessesError;
  }

  const businessRows = (businesses ?? []) as BusinessRow[];
  const userIds = [
    ...new Set(
      businessRows
        .map((business) => business.user_id)
        .filter((userId): userId is string => Boolean(userId)),
    ),
  ];

  const [authProfiles, accessRows] = await Promise.all([
    fetchAuthProfiles(userIds),
    fetchUserAccessRows(),
  ]);

  const accessByUserId = new Map<string, UserAccessRow>();
  const accessByEmail = new Map<string, UserAccessRow>();

  for (const row of accessRows) {
    if (row.user_id) {
      accessByUserId.set(row.user_id, row);
    }

    if (row.email) {
      accessByEmail.set(row.email.toLowerCase(), row);
    }
  }

  const users = businessRows.map((business) => {
    const authProfile = business.user_id
      ? authProfiles.get(business.user_id) ?? null
      : null;

    const email =
      pickString(business, ["email", "contact_email", "user_email"]) ??
      authProfile?.email ??
      null;

    const access = resolveAccessRow(
      business.user_id,
      email,
      accessByUserId,
      accessByEmail,
    );

    return mapBusinessUser(business, authProfile, access);
  });

  if (options.pendingOnly) {
    return users.filter((user) => !user.approved);
  }

  return users;
}

export function mergeAccessIntoBusinessUser(
  user: AdminBusinessUser,
  access: UserAccessRow,
): AdminBusinessUser {
  return {
    ...user,
    accessId: access.id,
    approved: access.approved,
    status: access.status as UserAccessStatus,
    createdAt: access.created_at,
  };
}
