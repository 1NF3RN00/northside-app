/**
 * Spinner — Operational loading indicator
 *
 * Purpose: Restrained loading feedback for async operations.
 */

import { cn } from "@/lib/utils";

export interface SpinnerProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
}

const sizeMap = {
  sm: "size-4 border-2",
  md: "size-6 border-2",
  lg: "size-8 border-[3px]",
};

export function Spinner({ className, size = "md", label = "Loading" }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label={label}
      className={cn(
        "animate-spin rounded-full",
        "border-glass-border border-t-accent",
        sizeMap[size],
        className,
      )}
    />
  );
}

export interface LoadingStateProps {
  className?: string;
  message?: string;
}

export function LoadingState({
  className,
  message = "Loading...",
}: LoadingStateProps) {
  return (
    <div
      className={cn(
        "flex min-h-workspace items-center justify-center",
        "bg-midnight text-foreground",
        className,
      )}
    >
      <div className="flex flex-col items-center gap-4">
        <Spinner size="lg" />
        <p className="text-body text-muted">{message}</p>
      </div>
    </div>
  );
}
