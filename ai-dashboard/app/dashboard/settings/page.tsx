"use client";

/**
 * Settings Page — System configuration workspace
 *
 * Purpose: Operational settings with hierarchy-driven layout architecture.
 * Navigation: Sub-workspace with back navigation to dashboard.
 */

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  FormField,
  FormSection,
  SettingsLayout,
  SettingsPanel,
} from "@/components/forms";
import { MobileWorkspaceLayout } from "@/components/mobile";
import { NavBackButton } from "@/components/navigation";
import { Button, Input, LoadingState, Text } from "@/components/ui";
import { supabase } from "../../../lib/supabase";

const SETTINGS_NAV = [
  {
    id: "account",
    label: "Account",
    description: "Identity and access",
  },
  {
    id: "workspace",
    label: "Workspace",
    description: "Operational environment",
  },
  {
    id: "system",
    label: "System",
    description: "Platform configuration",
  },
];

export default function SettingsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [activeSection, setActiveSection] = useState("account");

  useEffect(() => {
    async function loadSettings() {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      if (!user) {
        router.push("/login");
        return;
      }

      setEmail(user.email ?? "");
      setLoading(false);
    }

    loadSettings();
  }, [router]);

  async function handleSignOut() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (loading) {
    return <LoadingState message="Loading settings..." />;
  }

  return (
    <MobileWorkspaceLayout>
      <NavBackButton label="Dashboard" to="/dashboard" />

      <SettingsLayout
          title="Settings"
          description="Manage your operational workspace configuration and account access."
          navItems={SETTINGS_NAV}
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        >
          {activeSection === "account" && (
            <SettingsPanel>
              <FormSection
                title="Account Identity"
                label="Tier 1"
                description="Primary account credentials and access identity."
                tier="primary"
              >
                <FormField label="Email Address" tier="primary">
                  <Input value={email} readOnly variant="inset" />
                </FormField>
                <FormField
                  label="Authentication"
                  hint="Session managed through secure Supabase auth."
                  tier="secondary"
                >
                  <Button variant="destructive" onClick={handleSignOut}>
                    Sign Out
                  </Button>
                </FormField>
              </FormSection>
            </SettingsPanel>
          )}

          {activeSection === "workspace" && (
            <SettingsPanel>
              <FormSection
                title="Workspace Environment"
                label="Tier 2"
                description="Operational workspace configuration and business context."
                tier="secondary"
              >
                <FormField
                  label="Business Profile"
                  hint="Configure business intelligence in the Brain workspace."
                  tier="secondary"
                >
                  <Button
                    variant="secondary"
                    onClick={() => router.push("/dashboard/brain")}
                  >
                    Open Brain Configuration
                  </Button>
                </FormField>
                <FormField
                  label="Initial Setup"
                  hint="Connect Google Business and operational identity."
                  tier="passive"
                >
                  <Button
                    variant="ghost"
                    onClick={() => router.push("/dashboard/setup")}
                  >
                    Review Setup
                  </Button>
                </FormField>
              </FormSection>
            </SettingsPanel>
          )}

          {activeSection === "system" && (
            <SettingsPanel>
              <FormSection
                title="System Configuration"
                label="Tier 3"
                description="Platform-level settings and operational preferences."
                tier="passive"
              >
                <Text variant="muted">
                  Additional system configuration panels will be introduced in
                  future sprints. Use the command palette (⌘K) for rapid
                  navigation across workspaces.
                </Text>
              </FormSection>
            </SettingsPanel>
          )}
      </SettingsLayout>
    </MobileWorkspaceLayout>
  );
}
