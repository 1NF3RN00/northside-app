"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import { supabase } from "@/lib/supabase";

export default function ExtensionConnectedPage() {
  const router = useRouter();

  const [email, setEmail] =
    useState<string | null>(
      null,
    );

  const [
    isCheckingSession,
    setIsCheckingSession,
  ] = useState(true);

  useEffect(() => {
    async function verifySession() {
      const {
        data: { user },
      } =
        await supabase.auth.getUser();

      if (!user) {
        router.replace("/login");
        return;
      }

      setEmail(user.email ?? null);
      setIsCheckingSession(
        false,
      );
    }

    void verifySession();
  }, [router]);

  if (isCheckingSession) {
    return (
      <ConnectedShell>
        <p className="text-zinc-400 text-lg">
          Verifying connection...
        </p>
      </ConnectedShell>
    );
  }

  return (
    <ConnectedShell>
      <div
        className="
          h-24
          w-24
          rounded-[32px]
          bg-gradient-to-br
          from-cyan-400
          to-blue-600
          flex
          items-center
          justify-center
          text-3xl
          font-black
          mx-auto
          shadow-2xl
          shadow-cyan-500/20
        "
      >
        ✓
      </div>

      <p
        className="
          uppercase
          tracking-[0.3em]
          text-cyan-300
          text-sm
          mt-8
        "
      >
        InboxPilot Connected
      </p>

      <h1
        className="
          text-5xl
          font-black
          mt-4
          leading-tight
        "
      >
        Extension Connected
        Successfully
      </h1>

      {email && (
        <p
          className="
            text-zinc-500
            text-sm
            mt-4
          "
        >
          Signed in as {email}
        </p>
      )}

      <p
        className="
          text-zinc-400
          text-lg
          leading-8
          mt-6
        "
      >
        InboxPilot can now access
        your business brain and
        generate personalized
        email drafts in Gmail.
        You can close this tab.
      </p>

      <div
        className="
          mt-10
          bg-green-500/10
          border
          border-green-500/20
          rounded-2xl
          px-6
          py-5
          text-green-300
          font-semibold
        "
      >
        Ready to use in Gmail
      </div>

      <Link
        href="/dashboard/brain"
        className="
          inline-block
          mt-8
          text-cyan-300
          hover:text-cyan-200
          transition
          font-semibold
        "
      >
        Configure your brain →
      </Link>
    </ConnectedShell>
  );
}

function ConnectedShell({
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
          text-center
        "
      >
        {children}
      </div>
    </div>
  );
}
