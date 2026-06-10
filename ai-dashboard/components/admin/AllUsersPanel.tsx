"use client";

import { useCallback, useEffect, useState } from "react";

import { AllUsersTable } from "@/components/admin/AllUsersTable";
import { useAdminToast } from "@/components/admin/AdminToast";
import { LoadingState, Surface, Text } from "@/components/ui";
import { mergeAccessIntoBusinessUser } from "@/lib/admin/queries/businessUsers";
import { adminFetch } from "@/lib/admin/client";
import type {
  AdminBusinessUser,
  UserAccessAction,
  UserAccessRow,
} from "@/lib/admin/types";

export function AllUsersPanel() {
  const { showSuccess, showError } = useAdminToast();
  const [users, setUsers] = useState<AdminBusinessUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [pendingAction, setPendingAction] = useState<{
    businessId: string;
    action: UserAccessAction;
  } | null>(null);

  const loadUsers = useCallback(async () => {
    setError(null);

    try {
      const response = await adminFetch("/api/admin/users");

      if (!response.ok) {
        throw new Error("Failed to load users.");
      }

      const data = (await response.json()) as { users: AdminBusinessUser[] };
      setUsers(data.users);
    } catch (loadError) {
      console.error(loadError);
      setError("Unable to load users.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  async function handleToggle(user: AdminBusinessUser, action: UserAccessAction) {
    if (!user.email) {
      showError("Cannot update approval", "This account has no email on file.");
      return;
    }

    const previousUsers = users;
    setPendingAction({ businessId: user.businessId, action });

    setUsers((current) =>
      current.map((entry) =>
        entry.businessId === user.businessId
          ? {
              ...entry,
              approved: action === "approve",
              status: action === "approve" ? "approved" : "rejected",
            }
          : entry,
      ),
    );

    try {
      const response = await adminFetch("/api/admin/user-access", {
        method: "PATCH",
        body: JSON.stringify({
          id: user.accessId,
          userId: user.userId,
          email: user.email,
          action,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to ${action} user.`);
      }

      const data = (await response.json()) as { user: UserAccessRow };
      setUsers((current) =>
        current.map((entry) =>
          entry.businessId === user.businessId
            ? mergeAccessIntoBusinessUser(entry, data.user)
            : entry,
        ),
      );

      showSuccess(
        action === "approve" ? "User approved" : "User disapproved",
        action === "approve"
          ? "Access has been granted."
          : "Access has been revoked.",
      );
    } catch (actionError) {
      console.error(actionError);
      setUsers(previousUsers);
      showError(
        action === "approve" ? "Approval failed" : "Disapproval failed",
        "Please try again.",
      );
    } finally {
      setPendingAction(null);
    }
  }

  if (loading) {
    return <LoadingState message="Loading users..." />;
  }

  return (
    <div className="space-y-5">
      {error && (
        <Surface variant="operational" radius="md" padding="md">
          <Text variant="body">{error}</Text>
        </Surface>
      )}

      <AllUsersTable
        users={users}
        search={search}
        onSearchChange={setSearch}
        pendingAction={pendingAction}
        onToggle={(user, action) => void handleToggle(user, action)}
      />
    </div>
  );
}
