/**
 * ToneMemoryArchive — Saved writing samples for voice training
 *
 * Purpose: Archive pasted tone samples with naming, timestamps, and deletion.
 */

import { Calendar, Trash2 } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/cards";
import { Button, Input, Label, Text } from "@/components/ui";
import {
  formatToneMemoryTimestamp,
  type ToneMemoryEntry,
} from "@/lib/ai/toneMemory";

export interface ToneMemoryArchiveProps {
  entries: ToneMemoryEntry[];
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}

export function ToneMemoryArchive({
  entries,
  onRename,
  onDelete,
}: ToneMemoryArchiveProps) {
  return (
    <div className="space-y-4">
      <div>
        <Label tone="muted">Tone Memory</Label>
        <Text variant="body" className="mt-2">
          Saved writing samples are kept here and included automatically when
          you analyze your style.
        </Text>
      </div>

      {entries.length === 0 ? (
        <div className="rounded-md border border-dashed border-glass-border bg-overlay-darker px-5 py-8 text-center">
          <Text variant="body" className="text-muted-subtle">
            No saved samples yet. Paste writing above, name it, and hit Save to
            Memory.
          </Text>
        </div>
      ) : (
        <ul className="space-y-3">
          {entries.map((entry) => (
            <li key={entry.id}>
              <Card variant="operational" padding="md">
                <CardHeader className="items-start gap-4">
                  <div className="min-w-0 flex-1 space-y-3">
                    <Input
                      value={entry.name}
                      onChange={(event) =>
                        onRename(entry.id, event.target.value)
                      }
                      aria-label={`Name for ${entry.name}`}
                      variant="operational"
                      inputSize="sm"
                      className="font-semibold"
                    />
                    <Text
                      variant="caption"
                      className="flex items-center gap-2 text-muted-subtle"
                    >
                      <Calendar size={14} aria-hidden="true" />
                      {formatToneMemoryTimestamp(entry.savedAt)}
                    </Text>
                  </div>

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDelete(entry.id)}
                    aria-label={`Delete ${entry.name}`}
                    className="shrink-0 px-2 text-destructive hover:text-red-300"
                  >
                    <Trash2 size={16} />
                    Delete
                  </Button>
                </CardHeader>

                <CardContent className="mt-4">
                  <Text variant="body" className="line-clamp-4 leading-7">
                    {entry.content}
                  </Text>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
