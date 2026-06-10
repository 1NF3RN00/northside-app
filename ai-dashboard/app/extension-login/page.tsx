import { redirect } from "next/navigation";

const DASHBOARD_URL =
  process.env.NEXT_PUBLIC_DASHBOARD_URL ??
  "https://northsideintelligence.com";

export default function LegacyExtensionLoginPage() {
  redirect(
    `${DASHBOARD_URL}/dashboard/extension-connect`,
  );
}
