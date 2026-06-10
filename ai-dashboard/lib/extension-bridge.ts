import type { Session } from "@supabase/supabase-js";

import { supabase } from "./supabase";

import {
  validateExtensionIdAccess,
  getAllowedExtensionIds,
} from "./extension-allowlist";

export interface ExtensionSessionPayload {
  accessToken: string;
  email: string;
  businessName?: string;
  expiresAt?: number;
}

export interface ExtensionBridgeResult {
  success: boolean;
  error?: string;
}

interface ChromeRuntime {
  sendMessage: (
    extensionId: string,
    message: unknown,
    callback: (response: unknown) => void,
  ) => void;
  lastError?: { message: string };
}

interface ChromeGlobal {
  runtime?: ChromeRuntime;
}

interface ExtensionSetSessionResponse {
  success: boolean;
  error?: string;
}

function isExtensionFailureResponse(
  response: unknown,
): response is ExtensionSetSessionResponse & {
  success: false;
} {
  if (
    !response ||
    typeof response !== "object"
  ) {
    return false;
  }

  const candidate =
    response as ExtensionSetSessionResponse;

  return candidate.success === false;
}

async function fetchBusinessNameForUser(
  userId: string,
): Promise<string | null> {
  const { data, error } =
    await supabase
      .from("businesses")
      .select("business_name")
      .eq("user_id", userId)
      .maybeSingle();

  if (error) {
    console.warn(
      "[extension-bridge] Failed to load business name from businesses",
      error.message,
    );
  } else {
    const name =
      data?.business_name?.trim();

    if (name) {
      return name;
    }
  }

  const {
    data: brainData,
    error: brainError,
  } = await supabase
    .from("brains")
    .select("company_name")
    .eq("user_id", userId)
    .maybeSingle();

  if (brainError) {
    console.warn(
      "[extension-bridge] Failed to load business name from brains",
      brainError.message,
    );

    return null;
  }

  const companyName =
    brainData?.company_name?.trim();

  return companyName || null;
}

/**
 * Sends an authenticated Supabase session to the extension
 * via chrome.runtime.sendMessage(extensionId, ...).
 *
 * Requires externally_connectable in the extension manifest
 * pointing at this dashboard origin.
 */
export async function sendSessionToExtension(
  extensionId: string,
  session: Session,
): Promise<ExtensionBridgeResult> {
  const validation =
    validateExtensionIdAccess(
      extensionId,
      getAllowedExtensionIds(),
    );

  if (!validation.allowed) {
    return {
      success: false,
      error: validation.error,
    };
  }

  const chromeRuntime = (
    window as Window & { chrome?: ChromeGlobal }
  ).chrome?.runtime;

  if (!chromeRuntime?.sendMessage) {
    return {
      success: false,
      error:
        "Chrome extension bridge unavailable. Open this page in Chrome with InboxPilot installed.",
    };
  }

  if (!session.expires_at) {
    return {
      success: false,
      error:
        "Session missing expiry. Sign in again.",
    };
  }

  const businessName =
    await fetchBusinessNameForUser(
      session.user.id,
    );

  const payload: ExtensionSessionPayload =
    {
      accessToken:
        session.access_token,

      email:
        session.user.email ?? "",

      businessName:
        businessName ?? undefined,

      expiresAt:
        session.expires_at * 1000,
    };

  return new Promise((resolve) => {
    chromeRuntime.sendMessage(
      extensionId,
      {
        type: "SET_SESSION",
        session: payload,
      },
      (response) => {
        if (chromeRuntime.lastError) {
          resolve({
            success: false,
            error:
              chromeRuntime.lastError
                .message,
          });

          return;
        }

        if (
          isExtensionFailureResponse(
            response,
          )
        ) {
          resolve({
            success: false,
            error:
              typeof response.error ===
              "string"
                ? response.error
                : "Extension failed to store session.",
          });

          return;
        }

        resolve({
          success: true,
        });
      },
    );
  });
}
