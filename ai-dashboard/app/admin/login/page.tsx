"use client";

/**
 * Admin Login — Authentication entry for the admin console
 *
 * Redirects authenticated admins to the console; shows access denied for
 * signed-in users who are not in public.admin_users.
 */

import { Suspense, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

import {
  AdminAccessDiagnosticsPanel,
} from "@/components/admin";
import { FormField } from "@/components/forms";
import {
  AtmosphericOrb,
  Button,
  buttonVariants,
  Heading,
  Input,
  Label,
  LoadingState,
  Surface,
  Text,
} from "@/components/ui";
import { checkAdminAccess } from "@/lib/admin/checkAdminAccess";
import {
  getAdminAccessDiagnostics,
  type AdminAccessDiagnostics,
} from "@/lib/admin/getAdminAccessDiagnostics";
import { getAuthCallbackUrl, getSafeAdminRedirectPath } from "@/lib/supabase/redirect";
import { cn } from "@/lib/utils";
import { supabase } from "@/lib/supabase";

type ViewState = "loading" | "login" | "denied";

function AdminLoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectPath = getSafeAdminRedirectPath(searchParams.get("redirect"));
  const forbidden = searchParams.get("error") === "forbidden";
  const authError = searchParams.get("error") === "auth";

  const [view, setView] = useState<ViewState>("loading");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [signedInEmail, setSignedInEmail] = useState("");
  const [diagnostics, setDiagnostics] = useState<AdminAccessDiagnostics | null>(
    null,
  );

  useEffect(() => {
    async function resolveSession() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setView("login");
        return;
      }

      setSignedInEmail(user.email ?? "");
      const isAdmin = await checkAdminAccess();

      if (isAdmin) {
        router.replace(redirectPath);
        return;
      }

      setDiagnostics(await getAdminAccessDiagnostics());
      setView("denied");
    }

    void resolveSession();
  }, [router, redirectPath]);

  async function handleSignIn() {
    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
      return;
    }

    const isAdmin = await checkAdminAccess();
    if (!isAdmin) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setSignedInEmail(user?.email ?? email);
      setDiagnostics(await getAdminAccessDiagnostics());
      setView("denied");
      return;
    }

    router.push(redirectPath);
  }

  async function handleMagicLink() {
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

  async function handleSignOut() {
    await supabase.auth.signOut();
    setSignedInEmail("");
    setDiagnostics(null);
    setView("login");
    router.replace("/admin/login");
  }

  if (view === "loading") {
    return <LoadingState message="Loading admin sign-in..." />;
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

      <div className="layout-container-dashboard relative z-raised grid w-full max-w-5xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Label size="lg">ADMIN CONSOLE</Label>

          <Heading level="display" as="h1" className="mt-8 text-hero sm:text-display">
            Internal
            <br />
            Administration
          </Heading>

          <Text variant="body-lg" className="layout-prose mt-8 sm:mt-10">
            Restricted to Northside Intelligence administrators. Sign in with an
            account listed in the admin registry.
          </Text>

          <Link
            href="/dashboard"
            className={cn(buttonVariants({ variant: "ghost" }), "mt-10 inline-flex")}
          >
            Back to dashboard
          </Link>
        </div>

        <div className="relative min-h-[480px]">
          <div
            className={cn(
              "absolute inset-0 flex items-center justify-center transition-panel",
              view === "login"
                ? "opacity-100 translate-y-0"
                : "opacity-0 -translate-y-6 pointer-events-none",
            )}
            aria-hidden={view !== "login"}
          >
            <Image
              src="/northside-logo-transparent.png"
              alt="Northside Intelligence"
              width={512}
              height={512}
              className="w-full max-w-[360px] object-contain drop-shadow-[0_32px_80px_rgb(0_0_0_/_0.55)]"
              priority
              unoptimized
            />
          </div>

          <Surface
            variant="elevated"
            radius="hero"
            padding="xl"
            className="transition-panel opacity-100 translate-y-0"
          >
            <AtmosphericOrb
              tone="accent"
              blur="sm"
              size="md"
              className="top-[-120px] right-[-120px]"
            />

            <div className="relative z-raised">
              {view === "denied" ? (
                <>
                  <Label tone="muted">Access denied</Label>
                  <Heading level="hero" as="h2" className="mt-5">
                    Not an administrator
                  </Heading>
                  <Text variant="body-lg" className="mt-5 max-w-md">
                    {signedInEmail
                      ? `Signed in as ${signedInEmail}, but this account is not in the admin registry. Contact a platform administrator to be added to admin_users.`
                      : "This account is not authorized for the admin console."}
                  </Text>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Button onClick={() => void handleSignOut()}>
                      Sign out and try another account
                    </Button>
                    <Link
                      href="/dashboard"
                      className={buttonVariants({ variant: "secondary" })}
                    >
                      Go to dashboard
                    </Link>
                  </div>
                  {diagnostics && (
                    <AdminAccessDiagnosticsPanel diagnostics={diagnostics} />
                  )}
                </>
              ) : (
                <>
                  <Label tone="muted">Administrator sign-in</Label>
                  <Heading level="hero" as="h2" className="mt-5">
                    Admin Console
                  </Heading>
                  <Text variant="body-lg" className="mt-5 max-w-md">
                    Sign in with your administrator credentials to continue.
                  </Text>

                  {(forbidden || authError) && (
                    <Text variant="body" className="mt-4 text-destructive">
                      {authError
                        ? "Authentication link expired or is invalid. Please sign in again."
                        : "You are not registered as an administrator."}
                    </Text>
                  )}

                  <div className="mt-12 space-y-4">
                    <FormField label="Email Address" htmlFor="admin-login-email">
                      <Input
                        id="admin-login-email"
                        placeholder="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        variant="operational"
                      />
                    </FormField>

                    <FormField label="Password" htmlFor="admin-login-password">
                      <Input
                        id="admin-login-password"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        variant="operational"
                      />
                    </FormField>

                    <Button fullWidth onClick={handleSignIn} disabled={loading}>
                      {loading ? "Signing in..." : "Sign in to Admin Console"}
                    </Button>

                    <Button
                      fullWidth
                      variant="secondary"
                      onClick={handleMagicLink}
                      disabled={loading}
                    >
                      Continue with magic link
                    </Button>
                  </div>
                </>
              )}
            </div>
          </Surface>
        </div>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<LoadingState message="Loading admin sign-in..." />}>
      <AdminLoginForm />
    </Suspense>
  );
}
