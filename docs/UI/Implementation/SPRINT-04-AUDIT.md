# SPRINT-04 — Card System Audit

## Purpose

Pre-implementation audit of all cards, panels, and operational surfaces prior to unified card architecture.

---

## Executive Finding

The ecosystem had **15+ independent card dialects** with duplicated glass recipes, inconsistent elevation, and no shared variant system. The foundation `Card` primitive existed but was a thin wrapper used only on the dashboard — everywhere else used inline Tailwind.

---

## Inconsistent Cards

| Dialect | Location | Pattern |
|---------|----------|---------|
| Operational gradient | ReviewCard, AnalyticsOverview | `rounded-[32px] border-cyan-500/10 bg-gradient-to-br from-white/[0.05]` |
| Glass subtle | Leads KPI, Status rows | `rounded-3xl bg-white/[0.03] border-white/10` |
| Glass medium | Brain forms | `rounded-3xl bg-white/[0.04]` |
| Hero gradient | Tools, Dashboard (legacy) | `rounded-[36px] from-cyan-500/10 via-blue-500/10 to-purple-500/10` |
| Rainbow tool cards | Tools page | Per-tool purple/orange/emerald/red gradients |
| Inset nested | ReviewDetailPanel | `rounded-2xl bg-black/20 bg-white/[0.03]` |
| Alert inline | ReviewCard, DetailPanel | Ad-hoc red/orange border recipes |

---

## Duplicated Styles

The same glass recipe appeared **50+ times** across:
- `ReviewCard.tsx`, `AnalyticsOverview.tsx`, `ReviewResponderSettings.tsx`
- `leads/page.tsx` (12+ occurrences)
- `brain/page.tsx` (6 occurrences)
- `tools/page.tsx`, `chatbot/page.tsx`

Each reimplemented: border, background opacity, border-radius, backdrop-blur, hover shadow.

---

## Spacing Issues

| Issue | Detail |
|-------|--------|
| Padding fragmentation | `p-4`, `p-5`, `p-6`, `p-7`, `p-8`, `p-10` without rules |
| Gap fragmentation | `gap-4`, `gap-5`, `gap-6` arbitrary per page |
| Radius fragmentation | `rounded-2xl`, `rounded-3xl`, `rounded-[32px]`, `rounded-[36px]`, `rounded-[40px]` |
| No card grid system | Each page defined its own grid classes |

---

## Hierarchy Failures

| Problem | Effect |
|---------|--------|
| All cards equal visual weight | No tier distinction between metrics, panels, alerts |
| Rainbow tool cards | Startup aesthetic, breaks brand restraint |
| Analytics cards with per-metric color borders | Rainbow dashboard anti-pattern |
| Hero panels same radius as metric cards | Weak executive emphasis |
| No elevation hierarchy | Flat vs elevated arbitrary |

---

## Audit Conclusion

Required: unified Card primitive with 8 variants, composition slots, CardGrid layouts, specialized AlertPanel/AIPanel/AnalyticsCard, and migration of all major surfaces.
