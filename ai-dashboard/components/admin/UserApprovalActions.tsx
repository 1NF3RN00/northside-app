"use client";

import { Check, X } from "lucide-react";

import { Button, Spinner } from "@/components/ui";
import type { UserAccessAction } from "@/lib/admin/types";

export interface UserApprovalActionsProps {
  disabled?: boolean;
  pendingAction: UserAccessAction | null;
  onApprove: () => void;
  onReject: () => void;
}

export function UserApprovalActions({
  disabled = false,
  pendingAction,
  onApprove,
  onReject,
}: UserApprovalActionsProps) {
  const isApproving = pendingAction === "approve";
  const isRejecting = pendingAction === "reject";
  const isPending = pendingAction !== null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        variant="secondary"
        size="sm"
        disabled={disabled || isPending}
        onClick={onApprove}
        aria-label="Approve user"
        title={disabled ? "Email required to manage access" : undefined}
      >
        {isApproving ? <Spinner size="sm" label="Approving" /> : <Check size={16} />}
        Approve
      </Button>
      <Button
        variant="destructive"
        size="sm"
        disabled={disabled || isPending}
        onClick={onReject}
        aria-label="Reject user"
        title={disabled ? "Email required to manage access" : undefined}
      >
        {isRejecting ? <Spinner size="sm" label="Rejecting" /> : <X size={16} />}
        Reject
      </Button>
    </div>
  );
}
