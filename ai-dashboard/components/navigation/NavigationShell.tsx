/**
 * NavigationShell — Root navigation orchestrator
 *
 * Purpose: Coordinates GlobalNav, MobileNav, CommandPalette, and visibility rules.
 * Used in: app/layout.tsx
 */

"use client";

import { useCallback, useState } from "react";

import {
  CommandPalette,
  useCommandPaletteShortcut,
} from "@/components/forms";
import { useNavigation } from "@/lib/navigation/useNavigation";
import { GlobalNav } from "./GlobalNav";
import { MobileNav, mobileNavOffsetClassName } from "./MobileNav";
import { cn } from "@/lib/utils";

export interface NavigationShellProps {
  children: React.ReactNode;
}

export function NavigationShell({ children }: NavigationShellProps) {
  const { hidden } = useNavigation();
  const [commandOpen, setCommandOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const openPalette = useCallback(() => setPaletteOpen(true), []);
  useCommandPaletteShortcut(openPalette);

  if (hidden) {
    return <>{children}</>;
  }

  return (
    <>
      <GlobalNav open={commandOpen} onOpenChange={setCommandOpen} />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      <MobileNav onOpenCommand={() => setCommandOpen(true)} />
      <div className={cn(mobileNavOffsetClassName)}>{children}</div>
    </>
  );
}
