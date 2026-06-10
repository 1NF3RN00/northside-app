/**
 * StatusRow — Infrastructure status using structured card inset pattern
 */

import { Card, Text } from "@/components/ui";
import type { SystemStatusItem } from "@/lib/dashboard/types";
import { cn } from "@/lib/utils";
import { LiveIndicator } from "./LiveIndicator";

export interface StatusRowProps {
  item: SystemStatusItem;
  className?: string;
}

export function StatusRow({ item, className }: StatusRowProps) {
  return (
    <Card
      variant="inset"
      radius="md"
      padding="none"
      className={cn(
        "flex items-center justify-between gap-4 px-4 py-3",
        "transition-operational hover:bg-glass-subtle",
        className,
      )}
    >
      <div className="min-w-0">
        <p className="font-semibold text-body">{item.label}</p>
        {item.detail && (
          <Text variant="caption" className="mt-1">
            {item.detail}
          </Text>
        )}
      </div>
      <LiveIndicator status={item.status} label={item.label} />
    </Card>
  );
}
