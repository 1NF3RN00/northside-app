/**
 * InfrastructurePanel — Live system status overview
 */

import type { SystemStatusItem } from "@/lib/dashboard/types";
import { ExecutivePanel } from "./ExecutivePanel";
import { StatusRow } from "./StatusRow";

export interface InfrastructurePanelProps {
  items: SystemStatusItem[];
  className?: string;
}

export function InfrastructurePanel({
  items,
  className,
}: InfrastructurePanelProps) {
  return (
    <ExecutivePanel
      label="System Status"
      title="Live Infrastructure"
      className={className}
    >
      <div className="space-y-3">
        {items.map((item) => (
          <StatusRow key={item.id} item={item} />
        ))}
      </div>
    </ExecutivePanel>
  );
}
