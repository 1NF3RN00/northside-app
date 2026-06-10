/**
 * SearchInput — Operational search field
 *
 * Purpose: Unified search input with icon, clear action, and keyboard hints.
 * Related: Input, CommandPalette
 */

"use client";

import { Search, X } from "lucide-react";
import {
  forwardRef,
  useImperativeHandle,
  useRef,
  type InputHTMLAttributes,
} from "react";

import { cn } from "@/lib/utils";
import { Input } from "./Input";

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  containerClassName?: string;
  onClear?: () => void;
  showClear?: boolean;
  variant?: "default" | "operational" | "ghost" | "inset";
  inputSize?: "md" | "sm" | "lg";
}

const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      className,
      containerClassName,
      value,
      onClear,
      showClear = true,
      variant = "operational",
      inputSize = "md",
      ...props
    },
    ref,
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);
    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    const hasValue = value !== undefined && value !== "";

    return (
      <div className={cn("relative", containerClassName)}>
        <Search
          size={18}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-subtle pointer-events-none"
          aria-hidden="true"
        />
        <Input
          ref={inputRef}
          type="search"
          variant={variant}
          inputSize={inputSize}
          value={value}
          className={cn("pl-12", showClear && hasValue && "pr-12", className)}
          {...props}
        />
        {showClear && hasValue && (
          <button
            type="button"
            onClick={() => {
              onClear?.();
              inputRef.current?.focus();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-muted-subtle hover:text-accent-muted transition-fast rounded-sm"
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>
    );
  },
);

SearchInput.displayName = "SearchInput";

export { SearchInput };
