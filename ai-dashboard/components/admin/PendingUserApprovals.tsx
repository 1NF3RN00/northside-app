"use client";

import { useCallback, useEffect, useState } from "react";

import { UserApprovalTable } from "@/components/admin/UserApprovalTable";
import { useAdminToast } from "@/components/admin/AdminToast";
import { LoadingState, Surface, Text } from "@/components/ui";
import { adminFetch } from "@/lib/admin/client";
import type { AdminBusinessUser, UserAccessAction } from "@/lib/admin/types";

export function PendingUserApprovals() {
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
      const response = await adminFetch("/api/admin/pending-users");

      if (!response.ok) {
        throw new Error("Failed to load pending users.");
      }

      const data = (await response.json()) as { users: AdminBusinessUser[] };
      setUsers(data.users);
    } catch (loadError) {
      console.error(loadError);
      setError("Unable to load pending user approvals.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadUsers();
  }, [loadUsers]);

  async function handleAction(user: AdminBusinessUser, action: UserAccessAction) {
    if (!user.email) {
      showError("Cannot update approval", "This account has no email on file.");
      return;
    }

    const previousUsers = users;
    setPendingAction({ businessId: user.businessId, action });
    setUsers((current) => current.filter((entry) => entry.businessId !== user.businessId));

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

      showSuccess(
        action === "approve" ? "User approved" : "User rejected",
        action === "approve"
          ? "Access has been granted."
          : "The access request was rejected.",
      );
    } catch (actionError) {
      console.error(actionError);
      setUsers(previousUsers);
      showError(
        action === "approve" ? "Approval failed" : "Rejection failed",
        "Please try again.",
      );
    } finally {
      setPendingAction(null);
    }
  }

  if (loading) {
    return <LoadingState message="Loading pending approvals..." />;
  }

  return (
    <div className="space-y-5">
      {error && (
        <Surface variant="operational" radius="md" padding="md">
          <Text variant="body">{error}</Text>
        </Surface>
      )}

      <UserApprovalTable
        users={users}
        search={search}
        onSearchChange={setSearch}
        pendingAction={pendingAction}
        onApprove={(user) => void handleAction(user, "approve")}
        onReject={(user) => void handleAction(user, "reject")}
      />
    </div>
  );
}
