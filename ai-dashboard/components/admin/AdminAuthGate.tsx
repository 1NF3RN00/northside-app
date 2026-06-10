"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

import { LoadingState } from "@/components/ui";
import { checkAdminAccess } from "@/lib/admin/checkAdminAccess";
import { supabase } from "@/lib/supabase";

type AuthState = "loading" | "ready";

export interface AdminAuthGateProps {
  children: (context: { email: string }) => ReactNode;
}

export function AdminAuthGate({ children }: AdminAuthGateProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [authState, setAuthState] = useState<AuthState>("loading");
  const [email, setEmail] = useState("");

  useEffect(() => {
    async function verify() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      const returnTo = pathname || "/admin";
      const loginUrl = `/admin/login?redirect=${encodeURIComponent(returnTo)}`;

      if (!user) {
        router.replace(loginUrl);
        return;
      }

      const isAdmin = await checkAdminAccess();
      if (!isAdmin) {
        router.replace(`${loginUrl}&error=forbidden`);
        return;
      }

      setEmail(user.email ?? "");
      setAuthState("ready");
    }

    void verify();
  }, [router, pathname]);

  if (authState === "loading") {
    return <LoadingState message="Verifying admin access..." />;
  }

  return <>{children({ email })}</>;
}
