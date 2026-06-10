/**
 * InlineEdit — Click-to-edit operational field
 *
 * Purpose: In-context editing without modal disruption.
 */

"use client";

import { Pencil, Check, X } from "lucide-react";
import { useState, type KeyboardEvent } from "react";

import { IconButton, Input } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface InlineEditProps {
  value: string;
  onSave: (value: string) => void;
  placeholder?: string;
  className?: string;
  displayClassName?: string;
}

export function InlineEdit({
  value,
  onSave,
  placeholder = "Enter value",
  className,
  displayClassName,
}: InlineEditProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  const commit = () => {
    onSave(draft.trim());
    setEditing(false);
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter") commit();
    if (event.key === "Escape") cancel();
  };

  if (editing) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          inputSize="sm"
          variant="operational"
          autoFocus
          className="flex-1"
        />
        <IconButton size="sm" title="Save" onClick={commit}>
          <Check size={16} />
        </IconButton>
        <IconButton size="sm" title="Cancel" onClick={cancel}>
          <X size={16} />
        </IconButton>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => {
        setDraft(value);
        setEditing(true);
      }}
      className={cn(
        "group flex items-center gap-2 text-left transition-operational rounded-md px-2 py-1 -mx-2 hover:bg-glass-subtle",
        className,
      )}
    >
      <span className={cn("text-body font-medium", displayClassName)}>
        {value || placeholder}
      </span>
      <Pencil
        size={14}
        className="opacity-0 group-hover:opacity-100 text-muted-subtle transition-fast"
        aria-hidden="true"
      />
    </button>
  );
}
