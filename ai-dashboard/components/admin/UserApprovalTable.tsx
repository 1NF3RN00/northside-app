"use client";

import { Users } from "lucide-react";

import { UserApprovalActions } from "@/components/admin/UserApprovalActions";
import { Badge, Label, SearchInput, Surface, Text } from "@/components/ui";
import type { AdminBusinessUser, UserAccessAction } from "@/lib/admin/types";

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString();
}

function statusVariant(status: AdminBusinessUser["status"]) {
  switch (status) {
    case "approved":
      return "success";
    case "rejected":
      return "destructive";
    case "pending":
      return "warning";
    default:
      return "warning";
  }
}

function statusLabel(status: AdminBusinessUser["status"]) {
  if (status === "none") return "Awaiting approval";
  return status;
}

function filterUsers(users: AdminBusinessUser[], search: string) {
  const normalizedSearch = search.trim().toLowerCase();

  if (!normalizedSearch) {
    return users;
  }

  return users.filter((user) => {
    const values = [user.userName, user.businessName, user.email]
      .filter(Boolean)
      .map((value) => value!.toLowerCase());

    return values.some((value) => value.includes(normalizedSearch));
  });
}

export interface UserApprovalTableProps {
  users: AdminBusinessUser[];
  search: string;
  onSearchChange: (value: string) => void;
  pendingAction: { businessId: string; action: UserAccessAction } | null;
  onApprove: (user: AdminBusinessUser) => void;
  onReject: (user: AdminBusinessUser) => void;
}

export function UserApprovalTable({
  users,
  search,
  onSearchChange,
  pendingAction,
  onApprove,
  onReject,
}: UserApprovalTableProps) {
  const filteredUsers = filterUsers(users, search);

  return (
    <Surface variant="elevated" radius="panel" padding="lg" className="space-y-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Label size="md">Pending User Approvals</Label>
          <Text variant="body" className="mt-2">
            Business accounts that have not been approved yet.
          </Text>
        </div>
        <SearchInput
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          onClear={() => onSearchChange("")}
          placeholder="Search name, business, or email..."
          containerClassName="w-full sm:w-80"
          aria-label="Search pending users"
        />
      </div>

      {filteredUsers.length === 0 ? (
        <div className="rounded-md border border-glass-border bg-glass-subtle px-6 py-12 text-center">
          <Users size={28} className="mx-auto text-muted-subtle" />
          <Text variant="body" className="mt-4 font-semibold">
            {users.length === 0 ? "No pending approvals" : "No matching users"}
          </Text>
          <Text variant="caption" className="mt-2 text-muted-subtle">
            {users.length === 0
              ? "Every business account is currently approved."
              : "Try a different search term."}
          </Text>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-md border border-glass-border">
          <table className="min-w-full text-left text-body-sm">
            <thead className="border-b border-glass-border bg-glass-subtle">
              <tr>
                <th className="px-4 py-3 font-semibold text-muted-subtle">User name</th>
                <th className="px-4 py-3 font-semibold text-muted-subtle">Business</th>
                <th className="px-4 py-3 font-semibold text-muted-subtle">Email</th>
                <th className="px-4 py-3 font-semibold text-muted-subtle">Registered</th>
                <th className="px-4 py-3 font-semibold text-muted-subtle">Status</th>
                <th className="px-4 py-3 font-semibold text-muted-subtle">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => {
                const actionForRow =
                  pendingAction?.businessId === user.businessId
                    ? pendingAction.action
                    : null;

                return (
                  <tr
                    key={user.businessId}
                    className="border-b border-glass-border last:border-b-0"
                  >
                    <td className="px-4 py-3 font-medium">
                      {user.userName ?? "—"}
                    </td>
                    <td className="px-4 py-3">{user.businessName ?? "—"}</td>
                    <td className="px-4 py-3 text-muted-subtle">
                      {user.email ?? "—"}
                    </td>
                    <td className="px-4 py-3 text-muted-subtle">
                      {formatDate(user.updatedAt)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge variant={statusVariant(user.status)}>
                        {statusLabel(user.status)}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <UserApprovalActions
                        disabled={!user.email}
                        pendingAction={actionForRow}
                        onApprove={() => onApprove(user)}
                        onReject={() => onReject(user)}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Surface>
  );
}
