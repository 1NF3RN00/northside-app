# SPRINT-07 — Analytics Audit

## Purpose

Pre-implementation audit of all analytics, charting, metrics, and operational intelligence systems prior to unified analytics architecture.

**Date:** 2026-05-24

---

## Executive Finding

The ecosystem had **fragmented metric surfaces** with no chart system, inconsistent trend visibility, and startup-style KPI rows. Analytics existed as static number cards without movement, context, or operational hierarchy. No centralized visualization primitives — each page invented its own metric presentation.

Analytics felt **flat and decorative** rather than **executive operational intelligence**.

---

## Clutter Identified

| Location | Problem | Severity |
|----------|---------|----------|
| `leads/page.tsx` | 1,200+ lines, inline KPI + duplicate sentiment logic | High |
| `AnalyticsOverview.tsx` | 5 static cards, no charts, no trends | High |
| `chatbot/page.tsx` | CardMetric row without movement or volume context | Medium |
| Review responder page | Metrics disconnected from classification charts | Medium |

---

## Inconsistent Charts

| Issue | Detail |
|-------|--------|
| No chart library | Zero SVG chart primitives — no sparklines, area charts, or distribution bars |
| No time series | Volume data existed in DB but never visualized |
| Per-page metric logic | Sentiment averaging duplicated in leads + chatbot pages |
| Trend inconsistency | Dashboard MetricCard had trends; AnalyticsCard and CardMetric did not |

---

## Hierarchy Failures

| Tier | Expected | Actual |
|------|----------|--------|
| Tier 1 | Actionable KPIs with live status | Static numbers only |
| Tier 2 | Trend + movement context | Missing entirely |
| Tier 3 | Distribution breakdowns | Not surfaced |

Review analytics showed 5 equal-weight cards with rainbow icon tones — no primary/secondary metric distinction.

---

## Visual Overload / Startup Patterns

| Pattern | Location |
|---------|----------|
| Rainbow icon tones per metric | `AnalyticsOverview` — success/warning/destructive icons on every card |
| Static vanity KPIs | Leads "Avg Sentiment: N/A" with no operational context |
| No movement visualization | All metrics felt dead — no sparklines or charts |
| Giant decorative potential | Leads page comments referenced "Beautiful SaaS-style UI" |
| Cyan timeframe pill buttons | Leads page — startup toggle pattern |

---

## Architectural Weaknesses

1. **No `components/analytics/` layer** — metrics scattered across cards and dashboard
2. **No `lib/analytics/` utilities** — trend/time-series logic duplicated per page
3. **AnalyticsCard was a thin wrapper** — no trend, sparkline, or live integration
4. **CardMetric trend was text-only** — no TrendIndicator component
5. **No motion system for data** — only LiveIndicator pulsed; charts had zero draw animation

---

## Data Sources Available (Unused)

| Source | Potential Analytics |
|--------|---------------------|
| `ai_reports.created_at` | Review volume time series |
| `ai_reports.sentiment` | Sentiment distribution |
| `chatbot_conversations.created_at` | Lead volume trends |
| Dashboard leads metric | Week-over-week trend (only place with trends) |

---

## Audit Conclusion

Analytics required a **centralized intelligence layer** — chart primitives, trend systems, metric hierarchy, and live data motion — applied consistently across dashboard, review responder, chatbot, and leads surfaces.
