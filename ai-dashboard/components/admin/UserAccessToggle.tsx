"use client";

import { Check, X } from "lucide-react";

import { Button, Spinner } from "@/components/ui";
import type { UserAccessAction } from "@/lib/admin/types";

export interface UserAccessToggleProps {
  rowId: string;
  approved: boolean;
  disabled?: boolean;
  pendingAction: UserAccessAction | null;
  onToggle: (action: UserAccessAction) => void;
}

export function UserAccessToggle({
  approved,
  disabled = false,
  pendingAction,
  onToggle,
}: UserAccessToggleProps) {
  const nextAction: UserAccessAction = approved ? "reject" : "approve";
  const isPending = pendingAction !== null;

  return (
    <Button
      variant={approved ? "secondary" : "destructive"}
      size="sm"
      disabled={disabled || isPending}
      onClick={() => onToggle(nextAction)}
      aria-label={approved ? "Disapprove user" : "Approve user"}
      title={disabled ? "Email required to manage access" : undefined}
    >
      {isPending ? (
        <Spinner size="sm" label={approved ? "Disapproving" : "Approving"} />
      ) : null}
      {approved ? "Approved" : "Not approved"}
    </Button>
  );
}
