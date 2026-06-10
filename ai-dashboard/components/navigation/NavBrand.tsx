/**
 * NavBrand — Ecosystem brand mark for navigation surfaces
 */

"use client";

import Image from "next/image";

import { Heading, Text } from "@/components/ui";
import { cn } from "@/lib/utils";

export interface NavBrandProps {
  collapsed?: boolean;
  className?: string;
}

export function NavBrand({ collapsed = false, className }: NavBrandProps) {
  return (
    <div
      className={cn(
        "flex w-full items-center overflow-hidden",
        collapsed ? "justify-center gap-0" : "justify-start gap-4",
        className,
      )}
    >
      <div
        className={cn(
          "flex shrink-0 items-center justify-center overflow-hidden rounded-md",
          "border border-glass-border bg-midnight shadow-accent-soft",
          collapsed ? "size-12" : "size-14",
        )}
      >
        <Image
          src="/northside-logo.png"
          alt="Northside Intelligence logo"
          width={56}
          height={56}
          className="h-full w-full object-cover"
          unoptimized
          priority
        />
      </div>

      <div
        className={cn(
          "min-w-0 whitespace-nowrap transition-nav",
          collapsed && "w-0 max-w-0 opacity-0",
        )}
      >
        <Heading level="subtitle" as="p" className="text-xl">
          Northside Intelligence
        </Heading>
        <Text variant="muted" className="text-body-sm">
          AI Business Stack
        </Text>
      </div>
    </div>
  );
}
