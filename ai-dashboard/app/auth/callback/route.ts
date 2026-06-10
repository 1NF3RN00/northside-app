import { type EmailOtpType } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";

import { getRedirectOrigin, getSafeRedirectPath } from "@/lib/supabase/redirect";
import { createClient } from "@/lib/supabase/server";

function redirectToLogin(origin: string): NextResponse {
  return NextResponse.redirect(`${origin}/login?error=auth`);
}

function redirectToApp(origin: string, path: string): NextResponse {
  return NextResponse.redirect(`${origin}${path}`);
}

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const tokenHash = requestUrl.searchParams.get("token_hash");
  const type = requestUrl.searchParams.get("type") as EmailOtpType | null;
  const next = getSafeRedirectPath(requestUrl.searchParams.get("next"));
  const origin = getRedirectOrigin(request);

  const supabase = await createClient();

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (error) {
      console.error("[auth/callback] Code exchange failed:", error.message);
      return redirectToLogin(origin);
    }

    return redirectToApp(origin, next);
  }

  if (tokenHash && type) {
    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash: tokenHash,
    });

    if (error) {
      console.error("[auth/callback] OTP verification failed:", {
        type,
        message: error.message,
      });
      return redirectToLogin(origin);
    }

    return redirectToApp(origin, next);
  }

  console.error("[auth/callback] Missing auth parameters", {
    hasCode: Boolean(code),
    hasTokenHash: Boolean(tokenHash),
    type,
  });

  return redirectToLogin(origin);
}
