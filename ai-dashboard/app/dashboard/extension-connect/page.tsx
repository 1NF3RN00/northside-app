"use client";

import {
  Suspense,
  useEffect,
  useState,
} from "react";

import {
  useRouter,
  useSearchParams,
} from "next/navigation";

import { supabase } from "@/lib/supabase";

import {
  validateExtensionIdAccess,
  getAllowedExtensionIds,
} from "@/lib/extension-allowlist";

import {
  sendSessionToExtension,
} from "@/lib/extension-bridge";

const CONNECT_PATH =
  "/dashboard/extension-connect";

const CONNECTED_PATH =
  "/dashboard/extension-connected";

function buildLoginRedirect(
  extensionId: string,
): string {
  const returnPath = `${CONNECT_PATH}?extensionId=${encodeURIComponent(extensionId)}`;

  return `/login?redirect=${encodeURIComponent(returnPath)}`;
}

function ExtensionConnectForm() {
  const router = useRouter();
  const searchParams =
    useSearchParams();

  const extensionId =
    searchParams.get(
      "extensionId",
    ) ?? "";

  const extensionIdValidation =
    validateExtensionIdAccess(
      extensionId,
      getAllowedExtensionIds(),
    );

  const extensionIdError =
    extensionId &&
    !extensionIdValidation.allowed
      ? extensionIdValidation.error ??
        "Unauthorized extension."
      : null;

  const [error, setError] =
    useState<string | null>(
      null,
    );

  const [
    isCheckingSession,
    setIsCheckingSession,
  ] = useState(true);

  async function completeConnection(
    session: NonNullable<
      Awaited<
        ReturnType<
          typeof supabase.auth.getSession
        >
      >["data"]["session"]
    >,
  ) {
    if (!extensionId) {
      setError(
        "Missing extension ID. Click Connect in the InboxPilot popup and try again.",
      );

      return;
    }

    if (
      !extensionIdValidation.allowed
    ) {
      setError(
        extensionIdValidation.error ??
          "Unauthorized extension.",
      );

      return;
    }

    const bridgeResult =
      await sendSessionToExtension(
        extensionId,
        session,
      );

    if (!bridgeResult.success) {
      setError(
        bridgeResult.error ??
          "Failed to connect extension.",
      );

      return;
    }

    router.replace(CONNECTED_PATH);
  }

  useEffect(() => {
    async function checkExistingSession() {
      const {
        data: { session },
      } =
        await supabase.auth.getSession();

      if (!session) {
        if (extensionId) {
          router.replace(
            buildLoginRedirect(
              extensionId,
            ),
          );
        } else {
          setIsCheckingSession(
            false,
          );
        }

        return;
      }

      if (
        extensionId &&
        extensionIdValidation.allowed
      ) {
        await completeConnection(
          session,
        );
        setIsCheckingSession(
          false,
        );
      } else {
        setIsCheckingSession(
          false,
        );
      }
    }

    void checkExistingSession();
  }, [extensionId]);

  if (isCheckingSession) {
    return (
      <ConnectShell>
        <p className="text-zinc-400 text-lg">
          Connecting InboxPilot...
        </p>
      </ConnectShell>
    );
  }

  return (
    <ConnectShell>
      <p
        className="
          uppercase
          tracking-[0.3em]
          text-cyan-300
          text-sm
        "
      >
        InboxPilot
      </p>

      <h1
        className="
          text-4xl
          font-black
          mt-4
          leading-tight
        "
      >
        Connect from
        the extension
      </h1>

      <p
        className="
          text-zinc-400
          text-lg
          leading-8
          mt-6
        "
      >
        Open the InboxPilot popup
        in Chrome and click
        Connect to start this flow.
      </p>

      {!extensionId && (
        <p className="mt-6 text-amber-300">
          Missing extension ID in
          this URL.
        </p>
      )}

      {extensionIdError && (
        <p className="mt-6 text-red-400">
          {extensionIdError}
        </p>
      )}

      {error && (
        <p className="mt-6 text-red-400">
          {error}
        </p>
      )}
    </ConnectShell>
  );
}

function ConnectShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      className="
        min-h-screen
        bg-[#020617]
        text-white
        flex
        items-center
        justify-center
        px-6
      "
    >
      <div
        className="
          w-full
          max-w-xl
          bg-white/[0.04]
          border
          border-white/10
          rounded-[36px]
          p-10
          backdrop-blur-2xl
        "
      >
        {children}
      </div>
    </div>
  );
}

export default function ExtensionConnectPage() {
  return (
    <Suspense
      fallback={
        <ConnectShell>
          <p className="text-zinc-400 text-lg">
            Loading...
          </p>
        </ConnectShell>
      }
    >
      <ExtensionConnectForm />
    </Suspense>
  );
}
