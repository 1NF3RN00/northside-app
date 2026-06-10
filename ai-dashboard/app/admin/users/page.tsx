"use client";

import { useRouter } from "next/navigation";

import {
  AdminAuthGate,
  AdminHeader,
  AdminLayout,
  AdminToastProvider,
  AllUsersPanel,
} from "@/components/admin";
import { supabase } from "@/lib/supabase";

export default function AdminUsersPage() {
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
              title="All Users"
              description="Browse every user and manage access approval."
              email={email}
            />
            <AllUsersPanel />
          </AdminLayout>
        )}
      </AdminAuthGate>
    </AdminToastProvider>
  );
}
