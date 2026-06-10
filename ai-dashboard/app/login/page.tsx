"use client";

/**
 * Login Page — Secure authentication entry point
 *
 * Purpose: Executive-grade workspace entry with secure auth flows.
 * Related: Button, Input, Surface, Typography, AtmosphericOrb
 */

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

import { FormField } from "@/components/forms";
import {
  AtmosphericOrb,
  Button,
  Heading,
  Input,
  Label,
  LoadingState,
  Surface,
  Text,
} from "@/components/ui";
import { getAuthCallbackUrl, getSafeRedirectPath } from "@/lib/supabase/redirect";
import { cn } from "@/lib/utils";
import { supabase } from "../../lib/supabase";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = getSafeRedirectPath(searchParams.get("redirect"));
  const authError = searchParams.get("error") === "auth";

  const [step, setStep] = useState<"welcome" | "auth">("welcome");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (authError) {
      setStep("auth");
    }
  }, [authError]);

  async function handleAuth() {
    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    setLoading(true);

    if (mode === "login") {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      setLoading(false);

      if (error) {
        alert(error.message);
        return;
      }

      router.push(redirectPath);
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: getAuthCallbackUrl(
            window.location.origin,
            redirectPath,
          ),
        },
      });

      setLoading(false);

      if (error) {
        alert(error.message);
        return;
      }

      alert("Account created. Check your email to verify your account.");
    }
  }

  async function magicLink() {
    if (!email) {
      alert("Please enter your email.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: getAuthCallbackUrl(
          window.location.origin,
          redirectPath,
        ),
      },
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    alert("Magic link sent to your inbox.");
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-midnight px-6 py-8 text-foreground sm:py-12 md:px-12">
      <div className="absolute inset-0 bg-atmosphere-accent" />

      <AtmosphericOrb
        tone="accent"
        blur="lg"
        size="lg"
        className="top-[-250px] right-[-200px]"
      />
      <AtmosphericOrb
        tone="blue"
        blur="xl"
        size="lg"
        className="bottom-[-300px] left-[-200px]"
      />

      <div className="absolute inset-0 bg-grid-subtle" />

      <div className="layout-container-dashboard relative z-raised grid grid-cols-1 items-center gap-12 xl:grid-cols-2 xl:gap-20">
        <div>
          <Label size="lg">OPERATING SYSTEM</Label>

          <Heading level="display" as="h1" className="mt-8 text-hero sm:text-display">
            Welcome
            <br />
            Aboard.
          </Heading>

          <Text variant="body-lg" className="layout-prose mt-8 sm:mt-10">
            Built to recover leads, automate operations, and centralize your
            business intelligence into one seamless operational infrastructure.
          </Text>

          <div className="mt-10 flex flex-wrap gap-4 sm:mt-14">
            {[
              "Recover Missed Calls",
              "Automate Client Communication",
              "Retain More Leads",
              "Scale Operations",
            ].map((item) => (
              <Surface
                key={item}
                variant="glass"
                radius="md"
                padding="none"
                className="px-5 py-3 text-muted font-medium"
              >
                {item}
              </Surface>
            ))}
          </div>

          {step === "welcome" && (
            <Button
              size="lg"
              className="mt-12 hover-lift sm:mt-16"
              onClick={() => setStep("auth")}
            >
              Enter Workspace
            </Button>
          )}
        </div>

        <div className="relative min-h-[540px] xl:min-h-[620px]">
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-panel",
              step === "welcome"
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-6 pointer-events-none",
            )}
            aria-hidden={step !== "welcome"}
          >
            <Image
              src="/northside-logo-transparent.png"
              alt="Northside Intelligence"
              width={1024}
              height={1024}
              className="w-full max-w-[720px] object-contain drop-shadow-[0_32px_80px_rgb(0_0_0_/_0.55)]"
              priority
              unoptimized
            />
          </div>

          <Surface
            variant="elevated"
            radius="hero"
            padding="xl"
            className={cn(
              "transition-panel",
              step === "auth"
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10 pointer-events-none",
            )}
          >
            <AtmosphericOrb
              tone="accent"
              blur="sm"
              size="md"
              className="top-[-120px] right-[-120px]"
            />

            <div className="relative z-raised">
              <Label tone="muted">Secure Authentication</Label>

              <Heading level="hero" as="h2" className="mt-5">
                {mode === "login" ? "Access Workspace" : "Create Account"}
              </Heading>

              <Text variant="body-lg" className="mt-5 max-w-md">
                {mode === "login"
                  ? "Continue into your operating system."
                  : "Initialize your operational infrastructure and begin automating operations."}
              </Text>

              {authError && (
                <Text variant="body" className="mt-4 text-destructive">
                  Authentication link expired or is invalid. Please sign in again.
                </Text>
              )}
            </div>

            <div className="relative z-raised mt-12 space-y-4">
              <FormField label="Email Address" htmlFor="login-email">
                <Input
                  id="login-email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  variant="operational"
                />
              </FormField>

              <FormField label="Password" htmlFor="login-password">
                <Input
                  id="login-password"
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  variant="operational"
                />
              </FormField>

              <Button
                fullWidth
                onClick={handleAuth}
                disabled={loading}
              >
                {loading
                  ? "Loading..."
                  : mode === "login"
                    ? "Access Dashboard"
                    : "Create Account"}
              </Button>

              <Button
                fullWidth
                variant="secondary"
                onClick={magicLink}
              >
                Continue With Magic Link
              </Button>

              <Button
                fullWidth
                variant="ghost"
                className="mt-4"
                onClick={() =>
                  setMode(mode === "login" ? "signup" : "login")
                }
              >
                {mode === "login"
                  ? "No account? Create one."
                  : "Already have an account? Login."}
              </Button>
            </div>
          </Surface>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoadingState />}>
      <LoginForm />
    </Suspense>
  );
}
