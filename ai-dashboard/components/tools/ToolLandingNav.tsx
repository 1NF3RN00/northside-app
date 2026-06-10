/**
 * ToolLandingNav — Public tool page header
 */

import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { NavBrand } from "@/components/navigation";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface ToolLandingNavProps {
  className?: string;
}

export function ToolLandingNav({ className }: ToolLandingNavProps) {
  return (
    <header
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <Link href="/login" className="transition-operational hover:opacity-90">
        <NavBrand />
      </Link>

      <div className="flex flex-wrap items-center gap-3">
        <Link href="/legal/inboxpilot">
          <Button variant="ghost" size="sm">
            Legal
          </Button>
        </Link>
        <Link href="/login">
          <Button variant="secondary" size="sm">
            Workspace Login
            <ExternalLink size={14} />
          </Button>
        </Link>
      </div>
    </header>
  );
}
