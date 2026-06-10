"use client";

import { Shield } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button, Heading, Label, Text } from "@/components/ui";

export interface AdminHeaderProps {
  title: string;
  description: string;
  email?: string;
}

export function AdminHeader({ title, description, email }: AdminHeaderProps) {
  const router = useRouter();

  return (
    <header className="flex flex-col gap-4 border-b border-glass-border pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-surface">
          <Shield size={22} className="text-accent-muted" />
        </div>
        <div>
          <Label size="md">Northside Intelligence</Label>
          <Heading level="title" as="h1" className="mt-2">
            {title}
          </Heading>
          <Text variant="body" className="mt-2">
            {description}
          </Text>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        {email && (
          <Text variant="caption" className="sm:text-right">
            {email}
          </Text>
        )}
        <Button variant="ghost" onClick={() => router.push("/dashboard")}>
          Dashboard
        </Button>
      </div>
    </header>
  );
}
