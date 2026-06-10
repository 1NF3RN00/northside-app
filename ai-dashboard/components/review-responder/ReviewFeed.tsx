"use client";

/**
 * ------------------------------------------------------------------
 * REVIEW FEED
 * ------------------------------------------------------------------
 *
 * WHAT THIS FILE DOES:
 * Displays:
 * - operational review feed
 * - AI review intelligence
 * - rapid business scanning UI
 *
 * WHY IT EXISTS:
 * Separates:
 * - feed orchestration
 * FROM
 * - dashboard shell
 *
 * HOW IT INTERACTS:
 * Uses:
 * - Supabase
 * - structured AI reports
 * - operational review metadata
 * ------------------------------------------------------------------
 */

import { useEffect, useState } from "react";

import { supabase } from "@/lib/supabase";

import ReviewCard from "./ReviewCard";

interface ReviewFeedItem {
  id: string;

  bot_id: string;

  review_id: string;

  sentiment: string;

  urgency: string;

  reputation_risk: string;

  professional_response: string;

  friendly_response: string;

  apologetic_response: string;

  promotional_response: string;

  casual_response: string;

  created_at: string;

  reviews: {
    author_name: string;

    rating: number;

    review_text: string;

    created_at: string;
  };
}

export default function ReviewFeed() {
  const [reports, setReports] =
    useState<ReviewFeedItem[]>([]);

  const [loading, setLoading] =
    useState(true);

  /**
   * --------------------------------------------------------
   * LOAD REVIEW FEED
   * --------------------------------------------------------
   *
   * IMPORTANT:
   * Uses existing tenant-aware Supabase flow.
   */

  async function loadFeed() {
    try {
      const { data, error } =
        await supabase
          .from("ai_reports")
          .select(`
            *,
            reviews (
              author_name,
              rating,
              review_text,
              created_at
            )
          `)
          .order("created_at", {
            ascending: false,
          });

      if (error) {
        console.error(error);

        return;
      }

      setReports(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFeed();
  }, []);

  /**
   * --------------------------------------------------------
   * LOADING STATE
   * --------------------------------------------------------
   */

  if (loading) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <div className="text-zinc-400">
          Loading operational review feed...
        </div>
      </div>
    );
  }

  /**
   * --------------------------------------------------------
   * EMPTY STATE
   * --------------------------------------------------------
   */

  if (reports.length === 0) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-12 text-center">
        <div className="text-2xl font-semibold">
          No Reviews Yet
        </div>

        <p className="mt-4 text-zinc-400">
          Once Google review polling begins,
          operational intelligence will appear here.
        </p>
      </div>
    );
  }

  /**
   * --------------------------------------------------------
   * FEED
   * --------------------------------------------------------
   */

  return (
    <div className="space-y-6">
      {reports.map((report) => (
        <ReviewCard
          key={report.id}
          report={report}
        />
      ))}
    </div>
  );
}