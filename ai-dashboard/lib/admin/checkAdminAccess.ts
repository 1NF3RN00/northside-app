import { getAdminAccessDiagnostics } from "@/lib/admin/getAdminAccessDiagnostics";

export async function checkAdminAccess(): Promise<boolean> {
  const diagnostics = await getAdminAccessDiagnostics();
  return diagnostics.isAdmin;
}
