/**
 * CommandPalette — Universal search and operational quick actions
 *
 * Purpose: Fast, intelligent navigation embedded in the operational ecosystem.
 * Related: GlobalNav, SearchInput, commandRegistry
 */

"use client";

import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";

import { Label, Surface, Text } from "@/components/ui";
import { SearchInput } from "@/components/ui/SearchInput";
import {
  buildCommandItems,
  filterCommands,
  type CommandItem,
} from "@/lib/forms/commandRegistry";
import { cn } from "@/lib/utils";

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [highlightIndex, setHighlightIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const allItems = useMemo(() => buildCommandItems(), []);
  const filtered = useMemo(
    () => filterCommands(query, allItems),
    [query, allItems],
  );

  const close = useCallback(() => {
    onOpenChange(false);
    setQuery("");
    setHighlightIndex(0);
  }, [onOpenChange]);

  const execute = useCallback(
    (item: CommandItem) => {
      close();
      if (item.action) {
        item.action();
      } else if (item.route) {
        router.push(item.route);
      }
    },
    [close, router],
  );

  useEffect(() => {
    if (!open) return;

    inputRef.current?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") close();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, close]);

  const handleInputKeyDown = (event: KeyboardEvent) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        setHighlightIndex((i) => Math.min(i + 1, filtered.length - 1));
        break;
      case "ArrowUp":
        event.preventDefault();
        setHighlightIndex((i) => Math.max(i - 1, 0));
        break;
      case "Enter":
        event.preventDefault();
        if (filtered[highlightIndex]) execute(filtered[highlightIndex]);
        break;
    }
  };

  const grouped = filtered.reduce<Record<string, CommandItem[]>>((acc, item) => {
    if (!acc[item.section]) acc[item.section] = [];
    acc[item.section].push(item);
    return acc;
  }, {});

  let flatIndex = -1;

  const palette = (
    <>
      <div
        className={cn(
          "fixed inset-0 bg-midnight-deep/70 backdrop-blur-glass-sm",
          "transition-operational",
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
        aria-hidden={!open}
        onClick={close}
        style={{ zIndex: 2147483645 }}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        aria-hidden={!open}
        className={cn(
          "fixed left-1/2 top-[12vh] w-command-palette max-w-[calc(100vw-2rem)] -translate-x-1/2",
          "transition-nav-panel origin-top",
          open
            ? "opacity-100 scale-100 pointer-events-auto nav-enter"
            : "opacity-0 scale-[0.98] pointer-events-none",
        )}
        style={{ zIndex: 2147483646 }}
      >
        <Surface
          variant="elevated"
          radius="panel"
          padding="none"
          className="command-palette-surface overflow-hidden"
        >
          <div className="border-b border-glass-border p-4">
            <Label size="sm">Command System</Label>
            <SearchInput
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setHighlightIndex(0);
              }}
              onClear={() => {
                setQuery("");
                setHighlightIndex(0);
              }}
              onKeyDown={handleInputKeyDown}
              placeholder="Search workspaces, tools, actions..."
              inputSize="md"
              className="mt-3"
            />
            <Text variant="caption" className="mt-2">
              ↑↓ navigate · Enter select · Esc close
            </Text>
          </div>

          <div className="max-h-[50vh] overflow-y-auto p-2">
            {filtered.length === 0 ? (
              <p className="px-4 py-8 text-center text-body-sm text-muted-subtle">
                No commands match your search
              </p>
            ) : (
              Object.entries(grouped).map(([section, items]) => (
                <div key={section} className="mb-2">
                  <p className="px-3 py-2 text-caption uppercase tracking-label-tight text-muted-quiet font-semibold">
                    {section}
                  </p>
                  <ul>
                    {items.map((item) => {
                      flatIndex += 1;
                      const index = flatIndex;
                      const Icon = item.icon;
                      const isHighlighted = index === highlightIndex;

                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onMouseEnter={() => setHighlightIndex(index)}
                            onClick={() => execute(item)}
                            className={cn(
                              "w-full flex items-center gap-3 rounded-md px-3 py-3 text-left transition-fast",
                              isHighlighted && "bg-accent-surface",
                            )}
                          >
                            {Icon && (
                              <Icon
                                size={18}
                                className="shrink-0 text-accent-muted"
                              />
                            )}
                            <div className="min-w-0">
                              <p className="text-body-sm font-semibold">
                                {item.label}
                              </p>
                              {item.description && (
                                <p className="text-caption text-muted-subtle truncate">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>
        </Surface>
      </div>
    </>
  );

  if (typeof document === "undefined") return null;

  return createPortal(palette, document.body);
}

export function useCommandPaletteShortcut(onOpen: () => void) {
  useEffect(() => {
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        onOpen();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onOpen]);
}
