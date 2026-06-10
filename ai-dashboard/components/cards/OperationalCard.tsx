/**
 * OperationalCard — General-purpose operational content card
 *
 * Purpose: Scannable workflow cards with optional interactivity.
 */

"use client";

import Link from "next/link";

import { Card } from "@/components/ui";
import { cn } from "@/lib/utils";
import {
  CardContent,
  CardFooter,
  CardHeader,
  CardIcon,
  CardTitle,
  type CardIconProps,
} from "./CardComposition";

export interface OperationalCardProps {
  title: string;
  description?: string;
  label?: string;
  icon?: CardIconProps["icon"];
  iconTone?: CardIconProps["tone"];
  href?: string;
  onClick?: () => void;
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
  active?: boolean;
}

export function OperationalCard({
  title,
  description,
  label,
  icon,
  iconTone = "accent",
  href,
  onClick,
  footer,
  children,
  className,
  active = false,
}: OperationalCardProps) {
  const content = (
    <Card
      variant="operational"
      radius="panel"
      padding="md"
      interactive={active ? "active" : href || onClick ? "hover" : "none"}
      className={cn(
        "flex h-full min-h-36 flex-col gap-3",
        active && "border-accent-border ring-1 ring-accent-focus/20",
        className,
      )}
    >
      {(icon || label) && (
        <CardHeader>
          {label && <span className="text-caption text-muted-subtle uppercase tracking-label-tight">{label}</span>}
          {icon && <CardIcon icon={icon} tone={iconTone} />}
        </CardHeader>
      )}

      <CardTitle title={title} description={description} />

      {children && <CardContent>{children}</CardContent>}
      {footer && <CardFooter>{footer}</CardFooter>}
    </Card>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className="block h-full w-full text-left">
        {content}
      </button>
    );
  }

  return content;
}
