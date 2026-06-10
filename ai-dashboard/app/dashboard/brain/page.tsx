"use client";

/**
 * Brain Page — Operational memory infrastructure workspace
 *
 * Purpose: Expansive business intelligence configuration with system integration visibility.
 * Related: BrainOverview, BrainMemoryField, BrainSystemsMap
 */

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Building2,
  MapPin,
  Megaphone,
  MessageSquare,
  PenLine,
  RotateCcw,
  Save,
  Wrench,
} from "lucide-react";

import {
  BrainMemoryField,
  BrainOverview,
  BrainSystemsMap,
} from "@/components/ai";
import { AIPanel, CardGrid } from "@/components/cards";
import { SettingsLayout } from "@/components/forms";
import { MobileWorkspaceLayout } from "@/components/mobile";
import { NavBackButton } from "@/components/navigation";
import { Button, LoadingState } from "@/components/ui";
import {
  computeMemoryCompleteness,
  countConfiguredFields,
  type BrainMemoryField as BrainField,
} from "@/lib/ai/brainUtils";
import { supabase } from "../../../lib/supabase";

const BRAIN_NAV = [
  { id: "memory", label: "Memory", description: "Business intelligence fields" },
  { id: "systems", label: "Systems", description: "Connected integrations" },
];

const CONNECTED_SYSTEMS = [
  {
    id: "chatbot",
    name: "Website Chatbot",
    route: "/dashboard/tools/chatbot",
    status: "active" as const,
    description: "Lead capture and customer engagement",
  },
  {
    id: "review-responder",
    name: "Review Responder",
    route: "/dashboard/tools/review-responder",
    status: "configured" as const,
    description: "Review intelligence and response generation",
  },
  {
    id: "personality",
    name: "Voice Profile",
    route: "/dashboard/personality",
    status: "pending" as const,
    description: "Communication style and tone training",
  },
  {
    id: "leads",
    name: "Lead Intelligence",
    route: "/dashboard/leads",
    status: "active" as const,
    description: "Conversation transcripts and lead data",
  },
];

export default function BrainPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeSection, setActiveSection] = useState("memory");

  const [businessName, setBusinessName] = useState("");
  const [services, setServices] = useState("");
  const [serviceArea, setServiceArea] = useState("");
  const [offers, setOffers] = useState("");
  const [tone, setTone] = useState("");
  const [signature, setSignature] = useState("");
  const [faq, setFaq] = useState("");
  const [lastUpdated, setLastUpdated] = useState("Never");

  const memoryFields: BrainField[] = useMemo(
    () => [
      { id: "services", label: "Services", value: services, tier: "primary", required: true },
      { id: "serviceArea", label: "Service Area", value: serviceArea, tier: "primary", required: true },
      { id: "offers", label: "Offers", value: offers, tier: "secondary" },
      { id: "tone", label: "Brand Tone", value: tone, tier: "secondary" },
      { id: "signature", label: "Email Signature", value: signature, tier: "secondary" },
      { id: "faq", label: "FAQs", value: faq, tier: "passive" },
    ],
    [services, serviceArea, offers, tone, signature, faq],
  );

  const completeness = computeMemoryCompleteness(memoryFields);
  const configuredCount = countConfiguredFields(memoryFields);

  useEffect(() => {
    async function loadBrain() {
      const { data: userData } = await supabase.auth.getUser();
      const user = userData.user;

      if (!user) {
        router.push("/login");
        return;
      }

      const { data } = await supabase
        .from("businesses")
        .select("*")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!data) {
        router.push("/dashboard/setup");
        return;
      }

      setBusinessName(data.business_name || "");
      setServices(data.services || "");
      setServiceArea(data.service_area || "");
      setOffers(data.offers || "");
      setTone(data.tone || "");
      setSignature(data.signature || "");
      setFaq(data.faq || "");

      if (data.updated_at) {
        setLastUpdated(new Date(data.updated_at).toLocaleString());
      }

      setLoading(false);
    }

    loadBrain();
  }, [router]);

  async function saveBrain() {
    setSaving(true);

    const { data: userData } = await supabase.auth.getUser();
    const user = userData.user;
    if (!user) return;

    const now = new Date().toISOString();

    const { error } = await supabase
      .from("businesses")
      .update({
        services,
        service_area: serviceArea,
        offers,
        tone,
        signature,
        faq,
        updated_at: now,
      })
      .eq("user_id", user.id);

    setSaving(false);

    if (error) {
      alert(error.message);
      return;
    }

    setLastUpdated(new Date(now).toLocaleString());
    alert("Memory updated.");
  }

  function resetBrain() {
    if (!confirm("Clear all editable memory fields?")) return;
    setServices("");
    setServiceArea("");
    setOffers("");
    setTone("");
    setSignature("");
    setFaq("");
  }

  if (loading) {
    return <LoadingState message="Loading operational memory..." />;
  }

  return (
    <MobileWorkspaceLayout wide>
      <NavBackButton label="Dashboard" to="/dashboard" />

      <BrainOverview
          businessName={businessName}
          lastUpdated={lastUpdated}
          completeness={completeness}
          configuredFields={configuredCount}
          totalFields={memoryFields.length}
          connectedSystems={CONNECTED_SYSTEMS.filter((s) => s.status !== "pending").length}
      />

      <SettingsLayout
          title="Memory Configuration"
          description="Configure the operational intelligence that powers your business infrastructure."
          navItems={BRAIN_NAV}
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          navOrientation="horizontal"
        >
          {activeSection === "memory" && (
            <div className="space-y-ai-section">
              <CardGrid layout="operational">
                <AIPanel title="Services Offered" label="Primary Memory" padding="md">
                  <BrainMemoryField
                    id="brain-services"
                    label="Services"
                    icon={Wrench}
                    value={services}
                    onChange={setServices}
                    placeholder="Roof repair, roof replacement, gutters..."
                    tier="primary"
                    hint="Core services your business provides."
                  />
                </AIPanel>

                <AIPanel title="Service Area" label="Primary Memory" padding="md">
                  <BrainMemoryField
                    id="brain-area"
                    label="Coverage"
                    icon={MapPin}
                    value={serviceArea}
                    onChange={setServiceArea}
                    placeholder="Southern NH, Seacoast, Portland..."
                    tier="primary"
                    hint="Geographic areas you serve."
                  />
                </AIPanel>

                <AIPanel title="Current Offers" label="Secondary Memory" padding="md">
                  <BrainMemoryField
                    id="brain-offers"
                    label="Offers"
                    icon={Megaphone}
                    value={offers}
                    onChange={setOffers}
                    placeholder="Free estimates, financing available..."
                    tier="secondary"
                    footer={
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-4 px-0"
                        onClick={() => setOffers("")}
                      >
                        Clear Offers
                      </Button>
                    }
                  />
                </AIPanel>

                <AIPanel title="Brand Tone" label="Secondary Memory" padding="md">
                  <BrainMemoryField
                    id="brain-tone"
                    label="Voice"
                    icon={Building2}
                    value={tone}
                    onChange={setTone}
                    placeholder="Professional, trustworthy, premium..."
                    tier="secondary"
                    hint="Communication style for generated content."
                  />
                </AIPanel>

                <AIPanel title="Email Signature" label="Secondary Memory" padding="md">
                  <BrainMemoryField
                    id="brain-signature"
                    label="Signature"
                    icon={PenLine}
                    value={signature}
                    onChange={setSignature}
                    placeholder={"Best regards,\nJane Smith\nAcme Plumbing\n(555) 123-4567"}
                    tier="secondary"
                    minHeight="min-h-[160px]"
                    hint="Closing block appended to InboxPilot email drafts."
                  />
                </AIPanel>
              </CardGrid>

              <AIPanel title="FAQs / Important Notes" label="Knowledge Base">
                <BrainMemoryField
                  id="brain-faq"
                  label="Knowledge Base"
                  icon={MessageSquare}
                  value={faq}
                  onChange={setFaq}
                  placeholder="Do you offer emergency tarping? Are estimates free?"
                  tier="passive"
                  minHeight="min-h-[208px]"
                />
              </AIPanel>

              <div className="grid gap-4 md:grid-cols-2">
                <Button fullWidth onClick={saveBrain} disabled={saving}>
                  <Save size={18} />
                  {saving ? "Saving..." : "Save Memory"}
                </Button>
                <Button fullWidth variant="destructive" onClick={resetBrain}>
                  <RotateCcw size={18} />
                  Reset Fields
                </Button>
                <Button
                  fullWidth
                  variant="secondary"
                  className="md:col-span-2"
                  onClick={() => router.push("/dashboard/personality")}
                >
                  Configure Voice Profile
                </Button>
              </div>
            </div>
          )}

          {activeSection === "systems" && (
            <BrainSystemsMap systems={CONNECTED_SYSTEMS} />
          )}
      </SettingsLayout>
    </MobileWorkspaceLayout>
  );
}
