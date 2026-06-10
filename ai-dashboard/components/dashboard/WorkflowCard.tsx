/**
 * WorkflowCard — Active workflow visibility using OperationalCard
 */

"use client";

import { ArrowUpRight } from "lucide-react";

import { OperationalCard } from "@/components/cards";
import type { WorkflowItem } from "@/lib/dashboard/types";
import { LiveIndicator } from "./LiveIndicator";

export interface WorkflowCardProps {
  workflow: WorkflowItem;
  className?: string;
}

export function WorkflowCard({ workflow, className }: WorkflowCardProps) {
  return (
    <OperationalCard
      title={workflow.name}
      description={workflow.description}
      href={workflow.route}
      className={className}
      footer={
        <div className="flex items-center justify-between">
          <LiveIndicator status={workflow.status} label={workflow.name} />
          <ArrowUpRight size={16} className="text-muted-quiet" aria-hidden="true" />
        </div>
      }
    />
  );
}
