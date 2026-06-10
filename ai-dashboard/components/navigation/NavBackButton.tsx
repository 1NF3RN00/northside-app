/**
 * NavBackButton — Workspace return navigation for focused subpages
 *
 * Purpose: Preserves immersion by providing contextual upward movement
 * without permanent sidebar visibility on sub-workspaces.
 */

"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { getNavBackTarget } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export interface NavBackButtonProps {
  to?: string;
  label?: string;
  className?: string;
}

export function NavBackButton({ to, label, className }: NavBackButtonProps) {
  const pathname = usePathname() ?? "";
  const fallback = getNavBackTarget(pathname);
  const href = to ?? fallback?.route ?? "/dashboard";
  const text = label ?? fallback?.label ?? "Back";

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-2",
        "text-body-sm text-muted-subtle",
        "transition-operational hover:text-accent-muted",
        "mb-6",
        className,
      )}
    >
      <ArrowLeft size={18} aria-hidden="true" />
      {text}
    </Link>
  );
}
