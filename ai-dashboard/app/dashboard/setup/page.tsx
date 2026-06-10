"use client";

/**
 * Setup Page — Operational infrastructure initialization
 *
 * Purpose: Guided multi-step business profile configuration.
 * Related: StepWizard, FormField, Input, SearchInput
 */

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Info } from "lucide-react";

import {
  BusinessPlaceSearch,
  type BusinessPlaceSelection,
  FormField,
  FormGroup,
  FormSection,
  StepWizard,
} from "@/components/forms";
import {
  AtmosphericOrb,
  Button,
  Heading,
  Input,
  Label,
  Surface,
  Text,
} from "@/components/ui";
import { supabase } from "../../../lib/supabase";

const SETUP_STEPS = [
  {
    id: "connect",
    label: "Connect Business",
    description: "Link Google Business profile",
  },
  {
    id: "details",
    label: "Business Details",
    description: "Operational identity",
  },
  {
    id: "launch",
    label: "Initialize",
    description: "Launch workspace",
  },
];

export default function SetupPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("");
  const [phone, setPhone] = useState("");
  const [googlePlaceId, setGooglePlaceId] = useState("");
  const [googleAddress, setGoogleAddress] = useState("");
  const [googleMapsUrl, setGoogleMapsUrl] = useState("");
  const [isManualEntry, setIsManualEntry] = useState(false);
  const [saving, setSaving] = useState(false);
  const [showInfo, setShowInfo] = useState(false);

  function handleBusinessSelect(selection: BusinessPlaceSelection) {
    setBusinessName(selection.businessName);
    setGooglePlaceId(selection.googlePlaceId);
    setGoogleAddress(selection.googleAddress);
    setGoogleMapsUrl(selection.googleMapsUrl);
    setIsManualEntry(selection.isManualEntry);
  }

  function handleStepChange(nextStep: number) {
    if (step === 0 && nextStep > 0 && !businessName.trim()) {
      alert("Please search for your business or add it manually to continue.");
      return;
    }

    setStep(nextStep);
  }

  async function saveBusiness() {
    try {
      if (saving) return;

      if (!businessName.trim()) {
        alert("Please enter or select your business.");
        return;
      }

      setSaving(true);

      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        alert("Not logged in.");
        return;
      }

      const { data: existingBusiness } = await supabase
        .from("businesses")
        .select("id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (existingBusiness) {
        alert("Business already exists.");
        router.push("/dashboard");
        return;
      }

      const { error } = await supabase.from("businesses").insert({
        user_id: user.id,
        business_name: businessName,
        industry,
        phone,
        google_place_id: googlePlaceId,
        google_business_name: businessName,
        google_maps_url: googleMapsUrl,
        google_address: googleAddress,
      });

      if (error) {
        console.error(error);
        alert(error.message);
        return;
      }

      router.push("/dashboard");
    } catch (error) {
      console.error(error);
      alert("Failed to create workspace.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-midnight text-foreground flex items-center justify-center px-6">
      <AtmosphericOrb
        tone="accent"
        blur="lg"
        size="lg"
        className="top-[-200px] left-[-200px]"
      />
      <AtmosphericOrb
        tone="blue"
        blur="xl"
        size="md"
        className="bottom-[-200px] right-[-200px]"
      />

      <div className="relative z-raised w-full max-w-3xl">
        <Surface variant="elevated" radius="hero" padding="xl">
          <div>
            <Label size="lg">Northside Intelligence Platform</Label>
            <Heading level="hero" as="h1" className="mt-4">
              Connect your business.
            </Heading>
            <Text variant="body-lg" className="mt-5 max-w-2xl">
              Activate your AI operational stack by connecting your Google
              Business profile.
            </Text>
          </div>

          <div className="mt-10">
            <StepWizard
              steps={SETUP_STEPS}
              currentStep={step}
              onStepChange={handleStepChange}
              onComplete={saveBusiness}
              completeLabel="Launch Dashboard"
              isCompleting={saving}
            >
              {step === 0 && (
                <FormSection
                  title="Google Business Connection"
                  description="Search and select your business to enable review monitoring and AI orchestration."
                  tier="primary"
                >
                  <FormField
                    label="Search Your Business"
                    htmlFor="business-search"
                    hint="Start typing to search Google Business listings, or add your business manually if it isn't listed."
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <span className="sr-only" id="business-search-label">
                        Search Your Business
                      </span>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowInfo(!showInfo)}
                        className="ml-auto px-0"
                      >
                        <Info size={16} />
                        Info
                      </Button>
                    </div>
                    <BusinessPlaceSearch
                      id="business-search"
                      placeholder="Search Google Business..."
                      aria-labelledby="business-search-label"
                      onSelect={handleBusinessSelect}
                    />
                  </FormField>

                  {showInfo && (
                    <Surface variant="operational" radius="md" padding="md">
                      <Text variant="body">
                        Connecting your Google Business enables:
                      </Text>
                      <ul className="mt-3 space-y-2 text-body-sm text-muted">
                        <li>Automatic review monitoring</li>
                        <li>AI-generated responses</li>
                        <li>Reputation analytics</li>
                        <li>Operational sentiment tracking</li>
                      </ul>
                      <Text variant="caption" className="mt-4">
                        If your business is not listed, choose Add &ldquo;your
                        business name&rdquo; from the dropdown to continue
                        onboarding.
                      </Text>
                    </Surface>
                  )}

                  {businessName && (
                    <Surface variant="operational" radius="md" padding="md">
                      <Label tone="muted">
                        {isManualEntry
                          ? "Business Added Manually"
                          : "Google Business Connected"}
                      </Label>
                      <Heading level="subtitle" as="h3" className="mt-2">
                        {businessName}
                      </Heading>
                      {googleAddress && (
                        <Text variant="body" className="mt-2">
                          {googleAddress}
                        </Text>
                      )}
                      {isManualEntry && (
                        <Text variant="caption" className="mt-2">
                          Google Business can be linked later from settings.
                        </Text>
                      )}
                    </Surface>
                  )}
                </FormSection>
              )}

              {step === 1 && (
                <FormSection
                  title="Business Details"
                  description="Operational identity fields for your workspace."
                  tier="secondary"
                >
                  <FormGroup layout="grid" columns={2}>
                    <FormField label="Industry" htmlFor="industry">
                      <Input
                        id="industry"
                        placeholder="Industry"
                        value={industry}
                        onChange={(e) => setIndustry(e.target.value)}
                        variant="operational"
                      />
                    </FormField>
                    <FormField label="Phone Number" htmlFor="phone">
                      <Input
                        id="phone"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        variant="operational"
                      />
                    </FormField>
                  </FormGroup>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="Review Configuration"
                  description="Confirm your operational profile before initialization."
                  tier="primary"
                >
                  <Surface variant="structured" radius="md" padding="md" className="space-y-4">
                    <div>
                      <Text variant="caption">Business Name</Text>
                      <p className="text-body-lg font-semibold mt-1">
                        {businessName || "Not selected"}
                      </p>
                    </div>
                    {industry && (
                      <div>
                        <Text variant="caption">Industry</Text>
                        <p className="text-body font-medium mt-1">{industry}</p>
                      </div>
                    )}
                    {phone && (
                      <div>
                        <Text variant="caption">Phone</Text>
                        <p className="text-body font-medium mt-1">{phone}</p>
                      </div>
                    )}
                    {googleAddress && (
                      <div>
                        <Text variant="caption">Address</Text>
                        <p className="text-body font-medium mt-1">{googleAddress}</p>
                      </div>
                    )}
                  </Surface>
                </FormSection>
              )}
            </StepWizard>
          </div>
        </Surface>
      </div>
    </div>
  );
}
