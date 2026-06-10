/**
 * Dropdown — Custom operational selector (replaces native select)
 *
 * Purpose: Fully custom dropdown with keyboard navigation and optional search.
 * Related: Select (deprecated wrapper), FormField
 */

"use client";

import { ChevronDown, Check } from "lucide-react";
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { createPortal } from "react-dom";

import { fieldVariants } from "@/lib/forms/fieldVariants";
import { cn } from "@/lib/utils";

export interface DropdownOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface DropdownProps {
  options: DropdownOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchable?: boolean;
  disabled?: boolean;
  variant?: "default" | "operational" | "ghost" | "inset";
  inputSize?: "md" | "sm" | "lg";
  state?: "default" | "error" | "success";
  className?: string;
  id?: string;
  "aria-label"?: string;
}

const Dropdown = forwardRef<HTMLButtonElement, DropdownProps>(
  (
    {
      options,
      value: controlledValue,
      defaultValue,
      onValueChange,
      placeholder = "Select option",
      searchable = false,
      disabled = false,
      variant = "default",
      inputSize = "md",
      state = "default",
      className,
      id,
      "aria-label": ariaLabel,
    },
    ref,
  ) => {
    const generatedId = useId();
    const listboxId = id ?? generatedId;
    const [open, setOpen] = useState(false);
    const [internalValue, setInternalValue] = useState(defaultValue ?? "");
    const [search, setSearch] = useState("");
    const [highlightIndex, setHighlightIndex] = useState(0);
    const [menuPosition, setMenuPosition] = useState<{
      top: number;
      left: number;
      width: number;
    } | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);

    const updateMenuPosition = useCallback(() => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      setMenuPosition({
        top: rect.bottom + 6,
        left: rect.left,
        width: rect.width,
      });
    }, []);

    const value = controlledValue ?? internalValue;
    const selected = options.find((opt) => opt.value === value);

    const filteredOptions = searchable && search
      ? options.filter(
          (opt) =>
            opt.label.toLowerCase().includes(search.toLowerCase()) ||
            opt.description?.toLowerCase().includes(search.toLowerCase()),
        )
      : options;

    const selectOption = useCallback(
      (optionValue: string) => {
        if (controlledValue === undefined) {
          setInternalValue(optionValue);
        }
        onValueChange?.(optionValue);
        setOpen(false);
        setSearch("");
      },
      [controlledValue, onValueChange],
    );

    useEffect(() => {
      if (!open) {
        setMenuPosition(null);
        return;
      }

      updateMenuPosition();
      window.addEventListener("scroll", updateMenuPosition, true);
      window.addEventListener("resize", updateMenuPosition);

      return () => {
        window.removeEventListener("scroll", updateMenuPosition, true);
        window.removeEventListener("resize", updateMenuPosition);
      };
    }, [open, updateMenuPosition]);

    useEffect(() => {
      if (!open) return;

      const handleClickOutside = (event: MouseEvent) => {
        const target = event.target as Node;

        if (
          containerRef.current?.contains(target) ||
          menuRef.current?.contains(target)
        ) {
          return;
        }

        setOpen(false);
        setSearch("");
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [open]);

    useEffect(() => {
      if (open && searchable) {
        searchRef.current?.focus();
      }
    }, [open, searchable]);

    useEffect(() => {
      setHighlightIndex(0);
    }, [search, open]);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!open) {
        if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
          event.preventDefault();
          setOpen(true);
        }
        return;
      }

      switch (event.key) {
        case "Escape":
          event.preventDefault();
          setOpen(false);
          setSearch("");
          break;
        case "ArrowDown":
          event.preventDefault();
          setHighlightIndex((i) =>
            Math.min(i + 1, filteredOptions.length - 1),
          );
          break;
        case "ArrowUp":
          event.preventDefault();
          setHighlightIndex((i) => Math.max(i - 1, 0));
          break;
        case "Enter":
          event.preventDefault();
          if (filteredOptions[highlightIndex] && !filteredOptions[highlightIndex].disabled) {
            selectOption(filteredOptions[highlightIndex].value);
          }
          break;
        case "Tab":
          setOpen(false);
          setSearch("");
          break;
      }
    };

    const menuPanel = menuPosition
      ? createPortal(
          <div
            ref={menuRef}
            style={{
              position: "fixed",
              top: menuPosition.top,
              left: menuPosition.left,
              width: menuPosition.width,
              zIndex: 40,
            }}
            className={cn(
              "rounded-md border border-glass-border bg-overlay-nav backdrop-blur-glass shadow-panel",
              "overflow-hidden transition-fast origin-top",
              open
                ? "opacity-100 scale-100 pointer-events-auto"
                : "opacity-0 scale-[0.98] pointer-events-none",
            )}
          >
            {searchable && (
              <div className="border-b border-glass-border p-3">
                <input
                  ref={searchRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Search options..."
                  className={cn(
                    fieldVariants({ variant: "ghost", inputSize: "sm" }),
                    "text-body-sm",
                  )}
                  aria-label="Search options"
                />
              </div>
            )}

            <ul
              id={`${listboxId}-listbox`}
              role="listbox"
              aria-labelledby={listboxId}
              className="max-h-dropdown overflow-y-auto py-2"
            >
              {filteredOptions.length === 0 ? (
                <li className="px-4 py-3 text-body-sm text-muted-subtle">
                  No options found
                </li>
              ) : (
                filteredOptions.map((option, index) => {
                  const isSelected = option.value === value;
                  const isHighlighted = index === highlightIndex;

                  return (
                    <li
                      key={option.value}
                      role="option"
                      aria-selected={isSelected}
                      aria-disabled={option.disabled}
                      onMouseEnter={() => setHighlightIndex(index)}
                      onClick={() => {
                        if (!option.disabled) selectOption(option.value);
                      }}
                      className={cn(
                        "flex items-center justify-between gap-3 px-4 py-3 cursor-pointer transition-fast",
                        option.disabled && "opacity-40 pointer-events-none",
                        isHighlighted && "bg-accent-surface",
                        isSelected && "text-accent-muted",
                      )}
                    >
                      <div>
                        <p className="text-body-sm font-medium">{option.label}</p>
                        {option.description && (
                          <p className="text-caption text-muted-subtle mt-0.5">
                            {option.description}
                          </p>
                        )}
                      </div>
                      {isSelected && (
                        <Check size={16} className="shrink-0 text-accent-muted" />
                      )}
                    </li>
                  );
                })
              )}
            </ul>
          </div>,
          document.body,
        )
      : null;

    return (
      <div ref={containerRef} className={cn("relative", className)}>
        <button
          ref={ref}
          type="button"
          id={listboxId}
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={`${listboxId}-listbox`}
          aria-label={ariaLabel ?? placeholder}
          disabled={disabled}
          onClick={() => setOpen((prev) => !prev)}
          onKeyDown={handleKeyDown}
          className={cn(
            fieldVariants({ variant, inputSize, state }),
            "flex items-center justify-between gap-3 text-left cursor-pointer",
          )}
        >
          <span className={cn(!selected && "text-muted-subtle")}>
            {selected?.label ?? placeholder}
          </span>
          <ChevronDown
            size={18}
            className={cn(
              "shrink-0 text-muted-subtle transition-operational",
              open && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>

        {menuPanel}
      </div>
    );
  },
);

Dropdown.displayName = "Dropdown";

export { Dropdown };
