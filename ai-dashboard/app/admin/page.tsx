"use client";

/**
 * Admin Console — Internal administration for Northside Intelligence
 *
 * Access: restricted to users listed in public.admin_users
 */

import { useRouter } from "next/navigation";

import {
  AdminAuthGate,
  AdminHeader,
  AdminLayout,
  AdminToastProvider,
  PendingUserApprovals,
} from "@/components/admin";
import { supabase } from "@/lib/supabase";

export default function AdminPage() {
  const router = useRouter();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/admin/login");
  }

  return (
    <AdminToastProvider>
      <AdminAuthGate>
        {({ email }) => (
          <AdminLayout onLogout={handleLogout}>
            <AdminHeader
              title="Admin Console"
              description="Platform administration and user access management."
              email={email}
            />
            <PendingUserApprovals />
          </AdminLayout>
        )}
      </AdminAuthGate>
    </AdminToastProvider>
  );
}
