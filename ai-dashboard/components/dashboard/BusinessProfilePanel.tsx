/**
 * BusinessProfilePanel — Executive business identity overview
 */

import { Text } from "@/components/ui";
import type { BusinessProfile } from "@/lib/dashboard/types";
import { ExecutivePanel } from "./ExecutivePanel";

export interface BusinessProfilePanelProps {
  business: BusinessProfile;
  className?: string;
}

export function BusinessProfilePanel({
  business,
  className,
}: BusinessProfilePanelProps) {
  return (
    <ExecutivePanel
      label="Business Profile"
      title="System Identity"
      className={className}
    >
      <div className="grid h-full gap-4 sm:grid-cols-3 xl:grid-cols-1">
        <div className="rounded-md border border-glass-border bg-overlay-dark p-4">
          <Text variant="caption" className="uppercase tracking-label-tight">Industry</Text>
          <p className="mt-2 text-title font-black">
            {business.industry || "Not configured"}
          </p>
        </div>

        <div className="rounded-md border border-glass-border bg-overlay-dark p-4">
          <Text variant="caption" className="uppercase tracking-label-tight">Website</Text>
          <p className="mt-2 break-all text-body-lg font-bold">
            {business.website || "Not configured"}
          </p>
        </div>

        <div className="rounded-md border border-glass-border bg-overlay-dark p-4">
          <Text variant="caption" className="uppercase tracking-label-tight">Contact</Text>
          <p className="mt-2 text-body-lg font-bold">
            {business.phone || "Not configured"}
          </p>
        </div>
      </div>
    </ExecutivePanel>
  );
}
