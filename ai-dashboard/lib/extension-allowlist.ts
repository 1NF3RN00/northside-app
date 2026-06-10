const CHROME_EXTENSION_ID_PATTERN =
  /^[a-p]{32}$/i;

export function parseAllowedExtensionIds(
  raw: string | undefined,
): string[] {
  if (!raw?.trim()) {
    return [];
  }

  return [
    ...new Set(
      raw
        .split(",")
        .map((id) =>
          id.trim().toLowerCase(),
        )
        .filter(Boolean),
    ),
  ];
}

export function isValidChromeExtensionId(
  extensionId: string,
): boolean {
  return CHROME_EXTENSION_ID_PATTERN.test(
    extensionId.trim(),
  );
}

export function normalizeExtensionId(
  extensionId: string,
): string {
  return extensionId.trim().toLowerCase();
}

export interface ExtensionIdValidationResult {
  allowed: boolean;
  extensionId?: string;
  error?: string;
}

export function validateExtensionIdAccess(
  extensionId: string,
  allowedIds: string[],
  isProduction =
    process.env.NODE_ENV ===
    "production",
): ExtensionIdValidationResult {
  const normalized =
    normalizeExtensionId(extensionId);

  if (!normalized) {
    return {
      allowed: false,
      error:
        "Missing extension ID. Click Connect in the InboxPilot popup and try again.",
    };
  }

  if (
    !isValidChromeExtensionId(
      normalized,
    )
  ) {
    return {
      allowed: false,
      error:
        "Invalid extension ID format.",
    };
  }

  if (allowedIds.length === 0) {
    if (isProduction) {
      return {
        allowed: false,
        error:
          "Extension allowlist is not configured. Set NEXT_PUBLIC_ALLOWED_EXTENSION_IDS in production.",
      };
    }

    return {
      allowed: true,
      extensionId: normalized,
    };
  }

  if (
    !allowedIds.includes(normalized)
  ) {
    return {
      allowed: false,
      error:
        "This extension is not authorized to receive your session. Connect using the official InboxPilot extension.",
    };
  }

  return {
    allowed: true,
    extensionId: normalized,
  };
}

export function getAllowedExtensionIds():
  string[] {
  return parseAllowedExtensionIds(
    process.env
      .NEXT_PUBLIC_ALLOWED_EXTENSION_IDS,
  );
}
