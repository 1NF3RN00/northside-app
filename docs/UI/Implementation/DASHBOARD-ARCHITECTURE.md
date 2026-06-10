# Dashboard Architecture

## Purpose

Defines layout hierarchy, metric hierarchy, panel behavior, motion systems, and live infrastructure patterns for the executive dashboard.

**Source:** `components/dashboard/` + `lib/dashboard/`

---

## Design Intent

The dashboard is **mission control** — executive oversight over powerful operational systems.

Aligned with:
- `OPERATIONAL-HIERARCHY.md` — Tier 1/2/3 information priority
- `FOCUS-SYSTEM.md` — scanning state with breathable density
- `SPRINT-03-DASHBOARD.md` — NOT startup analytics spam

---

## Layout Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│  TIER 1 — EXECUTIVE HERO                                     │
│  Business identity · Live badge · Readiness score            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  TIER 1 — PRIMARY METRICS (4-col grid)                       │
│  Leads · Priority Alerts · Readiness · Brain Status          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  TIER 2 — ACTIVE WORKFLOWS (3-col grid)                      │
│  Lead Intelligence · Business Brain · Operational Tools      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  TIER 2 — EXECUTIVE PANELS (2-col grid)                      │
│  Business Profile · Live Infrastructure                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│  TIER 2 — OPERATIONAL ALERTS                                 │
│  Configuration gaps · Priority items                         │
└─────────────────────────────────────────────────────────────┘
```

---

## Metric Hierarchy

### Tier 1 — Primary Operational Metrics

Highest visual emphasis. Actionable. Live status indicators.

| Metric | Source | Status Logic |
|--------|--------|--------------|
| Leads Captured | `chatbot_conversations` count | operational if > 0, else standby |
| Priority Alerts | high/critical urgency count | attention if > 0 |
| System Readiness | profile completeness % | operational ≥75%, active ≥50%, attention <50% |
| Brain Status | personality_profile exists | operational if active, standby if configure |

### Trend Indicators

Leads metric includes week-over-week trend computed from `created_at`:
- `up` — more leads this week vs prior
- `down` — fewer leads this week
- `neutral` — stable

### Removed Vanity Metrics

These were removed (no data source, startup pattern):
- Time Saved Drafting Emails
- Missed Calls Recovered
- Captions Generated
- Reviews Addressed

---

## Dashboard Grid System

**Component:** `DashboardGrid`

| Variant | Layout | Use Case |
|---------|--------|----------|
| `metrics` | 1 → 2 → 4 cols | Tier 1 metrics |
| `workflows` | 1 → 3 cols | Active workflow cards |
| `panels` | 1 → 2 cols | Executive panels |
| `stack` | 1 col | Full-width sections |

**Spacing tokens:**
- `--spacing-dashboard-gap` (1.25rem) — metric/workflow gaps
- `--spacing-dashboard-gap-lg` (1.5rem) — panel gaps
- `--spacing-dashboard-section` (2rem) — section rhythm

---

## Panel Systems

### ExecutiveHero (Tier 1)
- Elevated surface with atmospheric orb
- Business name, live infrastructure badge
- Readiness score in inset surface
- Strongest visual presence on page

### ExecutivePanel (Tier 2)
- Structured panel with Label + Heading header
- Optional footer for actions
- Used by: BusinessProfile, Infrastructure, Alerts

### MetricCard (Tier 1)
- Operational Card variant with live indicator
- Metric value, optional trend, link if actionable

### WorkflowCard (Tier 2)
- Interactive card linking to active workspaces
- Live status per workflow

### OperationalAlertPanel (Tier 2)
- Surfaces configuration gaps and priority items
- "All Systems Clear" when no alerts

---

## Operational Grouping

| Group | Components | Purpose |
|-------|------------|---------|
| **Identity** | ExecutiveHero, BusinessProfilePanel | Who you are |
| **Intelligence** | MetricCard row | What's happening |
| **Movement** | WorkflowCard row | Where to go |
| **Infrastructure** | InfrastructurePanel, LiveIndicator | System health |
| **Attention** | OperationalAlertPanel | What needs action |

---

## Card Usage Rules

1. **Tier 1 metrics** → `MetricCard` (operational Card variant)
2. **Tier 2 panels** → `ExecutivePanel` (structured Panel variant)
3. **Workflow surfaces** → `WorkflowCard` (interactive Card)
4. **Hero** → `ExecutiveHero` (elevated Surface)
5. Never use inline glass recipes on dashboard
6. Never show "N/A" — use real values, "Not configured", or omit

---

## Motion Behavior

| Element | Motion | Purpose |
|---------|--------|---------|
| LiveIndicator dot | `animate-live-pulse` (2.4s) | Implies active infrastructure |
| LiveIndicator ring | `animate-live-ring` (2.4s) | Expanding pulse for live systems |
| MetricCard hover | `hover-lift-subtle` | Actionable affordance |
| WorkflowCard hover | `hover-lift-subtle` | Navigation affordance |
| StatusRow hover | `transition-operational` | Subtle interactivity |
| Page layout | `transition-nav` | Sidebar offset sync |

Motion is **restrained** — only live indicators pulse. No decorative animation.

---

## Live Infrastructure Behavior

### SystemStatus Types

| Status | Color | Pulse | Meaning |
|--------|-------|-------|---------|
| `operational` | Green | Yes | Fully active |
| `active` | Cyan | Yes | Running with activity |
| `standby` | Gray | No | Awaiting configuration/data |
| `attention` | Yellow | No | Requires action |

### Live Derivation

Status is computed from real data, not hardcoded:
- Brain → `business.services` exists
- Lead Pipeline → conversation count
- Priority Alerts → urgency filter
- Authentication → always operational when session active

### LiveStatusBadge

Hero displays "Infrastructure Live" with operational pulse when systems are online.

---

## Responsive Behavior

| Breakpoint | Metrics | Workflows | Panels |
|------------|---------|-----------|--------|
| Mobile | 1 col | 1 col | 1 col |
| sm | 2 col metrics | — | — |
| md | — | 3 col workflows | — |
| xl | 4 col metrics | — | 2 col panels |

Dashboard sidebar hidden on mobile (SPRINT-02). Content uses full width with bottom mobile nav.

---

## Data Layer

**Hook:** `useDashboardData`

Aggregates:
- Business profile from `businesses`
- Lead metrics from `chatbot_conversations`
- Readiness score from profile completeness
- Derived system status, workflows, alerts

Preserves existing auth redirect logic (login → setup → dashboard).

---

## File Structure

```
lib/dashboard/
  types.ts              — Dashboard data types
  useDashboardData.ts   — Data aggregation hook
  index.ts

components/dashboard/
  DashboardLayout.tsx   — Page scaffold + sections
  DashboardGrid.tsx     — Grid variants
  LiveIndicator.tsx     — Pulse indicators
  MetricCard.tsx        — Tier 1 metrics
  ExecutiveHero.tsx     — Tier 1 hero
  ExecutivePanel.tsx    — Tier 2 panel wrapper
  StatusRow.tsx         — Infrastructure status line
  WorkflowCard.tsx      — Workflow visibility
  OperationalAlertPanel.tsx — Alerts
  BusinessProfilePanel.tsx  — Identity panel
  InfrastructurePanel.tsx   — Live status panel
  index.ts
```

---

## Extension Guidelines

1. Add new metrics only when a **real data source** exists
2. Use `DashboardGrid` variants — never arbitrary grid classes
3. Derive status from data — never hardcode "operational"
4. Link actionable metrics to workflows via `href`
5. Alerts must include route + action label when actionable
