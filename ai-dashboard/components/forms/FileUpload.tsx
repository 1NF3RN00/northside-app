/**
 * FileUpload — Operational file intake surface
 *
 * Purpose: Custom drag-and-drop file upload replacing native file input UX.
 */

"use client";

import { Upload, FileText, X } from "lucide-react";
import { useCallback, useRef, useState, type DragEvent } from "react";

import { Button, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface FileUploadProps {
  accept?: string;
  multiple?: boolean;
  files: File[];
  onFilesChange: (files: File[]) => void;
  label?: string;
  hint?: string;
  className?: string;
}

export function FileUpload({
  accept = ".txt",
  multiple = true,
  files,
  onFilesChange,
  label = "Upload Files",
  hint = "Drop files here or click to browse",
  className,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const addFiles = useCallback(
    (incoming: FileList | null) => {
      if (!incoming) return;
      const next = multiple
        ? [...files, ...Array.from(incoming)]
        : [incoming[0]];
      onFilesChange(next.filter(Boolean));
    },
    [files, multiple, onFilesChange],
  );

  const removeFile = (index: number) => {
    onFilesChange(files.filter((_, i) => i !== index));
  };

  const handleDrop = (event: DragEvent) => {
    event.preventDefault();
    setDragging(false);
    addFiles(event.dataTransfer.files);
  };

  return (
    <div className={cn("space-y-form-gap", className)}>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "w-full rounded-md border-2 border-dashed p-10 text-center transition-operational cursor-pointer",
          dragging
            ? "border-accent bg-accent-surface"
            : "border-glass-border bg-glass-subtle hover:border-accent-border hover:bg-glass-soft",
        )}
      >
        <Upload
          size={32}
          className="mx-auto text-accent-muted mb-4"
          aria-hidden="true"
        />
        <p className="text-body-lg font-semibold text-foreground">{label}</p>
        <Text variant="caption" className="mt-2">
          {hint}
        </Text>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => addFiles(e.target.files)}
        />
      </button>

      {files.length > 0 && (
        <ul className="space-y-2">
          {files.map((file, index) => (
            <li
              key={`${file.name}-${index}`}
              className="flex items-center justify-between gap-3 rounded-md border border-glass-border bg-overlay-darker px-4 py-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <FileText size={18} className="shrink-0 text-accent-muted" />
                <div className="min-w-0">
                  <p className="text-body-sm font-medium truncate">{file.name}</p>
                  <p className="text-caption text-muted-subtle">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-caption text-success font-medium">Ready</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => removeFile(index)}
                  aria-label={`Remove ${file.name}`}
                  className="px-2"
                >
                  <X size={16} />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
