const DEFAULT_REDIRECT = "/dashboard";
const DEFAULT_ADMIN_REDIRECT = "/admin";

/** Prevent open redirects — only allow same-origin relative paths. */
export function getSafeRedirectPath(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return DEFAULT_REDIRECT;
  }
  return raw;
}

/** Post-admin-login destination — only allow admin routes (not /admin/login). */
export function getSafeAdminRedirectPath(raw: string | null): string {
  const path = getSafeRedirectPath(raw);
  if (
    path.startsWith("/admin") &&
    path !== "/admin/login" &&
    !path.startsWith("/admin/login/")
  ) {
    return path;
  }
  return DEFAULT_ADMIN_REDIRECT;
}

/** Resolve the public origin for redirects (Vercel preview/production safe). */
export function getRedirectOrigin(request: Request): string {
  const { origin } = new URL(request.url);
  const forwardedHost = request.headers.get("x-forwarded-host");
  const forwardedProto = request.headers.get("x-forwarded-proto") ?? "https";

  if (process.env.NODE_ENV === "development") {
    return origin;
  }

  if (forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }

  return origin;
}

/** Build the auth callback URL with an optional post-auth destination. */
export function getAuthCallbackUrl(
  origin: string,
  next: string = DEFAULT_REDIRECT,
): string {
  const safeNext = getSafeRedirectPath(next);
  const url = new URL("/auth/callback", origin);
  url.searchParams.set("next", safeNext);
  return url.toString();
}
