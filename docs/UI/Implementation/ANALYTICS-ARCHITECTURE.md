# Analytics Architecture

## Purpose

Defines the unified operational intelligence system — chart primitives, metric hierarchy, trend visualization, layout rules, and motion behavior.

**Source:** `components/analytics/` + `lib/analytics/`

---

## Design Intent

Analytics should resemble:
**"Bloomberg terminal philosophy redesigned with Porsche-level restraint."**

Aligned with:
- `OPERATIONAL-HIERARCHY.md` — Tier 1/2/3 information priority
- `GLOBAL-UI-REDESIGN-PROMPT.md` — executive infrastructure, no startup aesthetics
- `DASHBOARD-ARCHITECTURE.md` — mission control metric patterns

---

## Metric Hierarchy

### Tier 1 — Primary Operational KPIs

Highest visual emphasis. Actionable. Live status indicators.

| Surface | Metrics | Status Logic |
|---------|---------|--------------|
| Dashboard | Leads, Priority Alerts, Readiness, Brain | Derived from real data |
| Review Responder | Reviews Processed, Sentiment Health | Operational when data exists |
| Chatbot | Total Leads, Messages Handled | Operational when active |
| Leads | Total Leads, Leads Today | Operational when captured |

**Component:** `KPIMetric` with `variant="metric"` or `variant="analytics"`

### Tier 2 — Movement & Context

Trend indicators, sparklines, volume charts, distribution breakdowns.

| Element | Component | Purpose |
|---------|-----------|---------|
| Week-over-week change | `TrendIndicator` | Momentum visibility |
| Inline movement | `Sparkline` | Embedded in KPI cards |
| Volume over time | `OperationalChart` | 7-day activity |
| Classification mix | `DistributionChart` | Sentiment/risk breakdown |

**Component:** `AnalyticsPanel` wraps Tier 2 chart surfaces

### Tier 3 — Passive Detail

Chart axis labels, legend counts, period totals — quiet, unobtrusive.

---

## Chart Systems

### Sparkline

Minimal inline SVG polyline for KPI cards.

| Property | Rule |
|----------|------|
| Height | `--height-chart-sm` (2rem) |
| Max width | 7.5rem |
| Stroke | 1.5px, tokenized tone color |
| Fill | 10% opacity area under line |
| Animation | `animate-chart-draw` on mount |
| Axis | None — no clutter |

### OperationalChart

Restrained area/line chart for panel surfaces.

| Property | Rule |
|----------|------|
| Height | `--height-chart-md` (7.5rem) |
| Grid | 3 dashed horizontal lines at 25/50/75% |
| Grid color | `--color-chart-grid` |
| Data points | Visible dots only when value > 0 |
| Labels | Day abbreviations below chart |
| Total | Shown in header, not as giant number |

### DistributionChart

Segmented horizontal bar for classification breakdown.

| Property | Rule |
|----------|------|
| Bar height | 0.5rem (h-2) |
| Segments | Proportional width, semantic tone colors |
| Legend | Label · count, inline below bar |
| Empty state | "No data recorded" — never fake data |

---

## Trend Systems

### TrendIndicator

| Direction | Color | Icon |
|-----------|-------|------|
| `up` | `--color-success` | TrendingUp |
| `down` | `--color-warning` | TrendingDown |
| `neutral` | `--color-muted-subtle` | Minus |

**Computation:** `lib/analytics/trends.ts` — `computeTrend(current, prior, unit)`

Default comparison: week-over-week from `created_at` timestamps.

### Sparkline Integration

KPI cards show sparklines when 7-day bucket data is available. Tone follows status:
- `operational` → success
- `attention` → warning
- default → accent

---

## Operational Visibility Systems

### Live Data Feel

| Element | Motion | Token |
|---------|--------|-------|
| LiveIndicator on KPIs | `animate-live-pulse` | 2.4s operational ease |
| Metric values | `animate-metric-enter` | 400ms enter |
| Chart lines | `animate-chart-draw` | 800ms stroke draw |
| Distribution segments | `animate-metric-enter` | 400ms fade-in |
| Sparkline hover | opacity 70% → 100% | `transition-operational` |

Motion implies **live operational infrastructure** — never decorative animation.

### Status Derivation

All KPI status values computed from data:
- `operational` — system active with data
- `active` — running with recent activity
- `standby` — awaiting configuration or data
- `attention` — requires operator action

Never hardcode status values.

---

## Layout Rules

### AnalyticsGrid Variants

| Layout | Columns | Use Case |
|--------|---------|----------|
| `metrics` | 1 → 2 → 4 | Primary KPI rows |
| `scanning` | 1 → 2 → 5 | Review analytics scanning |
| `charts` | 1 → 2 | Chart panel pairs |
| `executive` | 1 → 3 | Hero + chart overview |
| `stack` | 1 | Full-width sections |

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--spacing-analytics-gap` | 1.25rem | KPI grid gaps |
| `--spacing-analytics-gap-lg` | 1.5rem | Chart panel gaps |
| `--spacing-analytics-section` | 2rem | Section rhythm |

### Page Composition Pattern

```
AnalyticsSection (label)
├── AnalyticsGrid layout="metrics|scanning"
│   └── KPIMetric × N
└── AnalyticsGrid layout="charts"
    ├── AnalyticsPanel → OperationalChart
    └── AnalyticsPanel → DistributionChart
```

---

## Data Layer

### Utilities (`lib/analytics/`)

| Module | Purpose |
|--------|---------|
| `types.ts` | TrendData, TimeSeriesPoint, DistributionSegment, OperationalKPI |
| `trends.ts` | computeTrend, filterByDateRange, countInPeriod |
| `timeSeries.ts` | bucketByDay, toSparklineValues, normalizeSparkline |
| `reviewAnalytics.ts` | computeReviewAnalytics |
| `leadAnalytics.ts` | computeLeadAnalytics, computeChatbotAnalytics |

### Aggregation Rules

1. Bucket timestamps into 7-day daily series
2. Compare current week vs prior week for trends
3. Never show vanity metrics without data sources
4. Replace "N/A" with "None" or omit

---

## Component Reference

| Component | Tier | Purpose |
|-----------|------|---------|
| `KPIMetric` | 1 | Executive KPI with trend + sparkline + live |
| `TrendIndicator` | 2 | Momentum change visibility |
| `Sparkline` | 2 | Inline movement chart |
| `OperationalChart` | 2 | Panel time series |
| `DistributionChart` | 2 | Segmented breakdown |
| `AnalyticsPanel` | 2 | Chart container with header |
| `AnalyticsGrid` | — | Layout system |
| `AnalyticsSection` | — | Labeled section wrapper |

---

## Migration Map

| Legacy | Replacement |
|--------|-------------|
| Static `AnalyticsCard` rows | `KPIMetric` + `AnalyticsGrid` |
| Inline trend icons in MetricCard | `TrendIndicator` |
| CardMetric text-only trends | `TrendIndicator` |
| Per-page sentiment calculations | `lib/analytics/leadAnalytics` |
| Per-page review metrics | `lib/analytics/reviewAnalytics` |
| Leads inline KPI section | `LeadsAnalyticsHeader` |
| Chatbot CardMetric row | `KPIMetric` + `OperationalChart` |

---

## Extension Guidelines

1. Add new KPIs only when a **real data source** exists
2. Use `computeTrend` — never hand-roll trend logic
3. Charts must use SVG primitives — no external chart libraries unless approved
4. Maximum 2 chart panels per analytics section — avoid overload
5. Sparklines on KPIs only when time series data is meaningful (≥2 points)
6. Distribution charts for classification data only — not vanity breakdowns

### Anti-Patterns

- ❌ Giant decorative graphs
- ❌ Rainbow per-metric colors
- ❌ Chart libraries with default startup styling
- ❌ Animated counting numbers
- ❌ 3D charts, gradients, or glow effects on data
- ❌ Metrics without operational status derivation

---

## File Structure

```
lib/analytics/
  types.ts
  trends.ts
  timeSeries.ts
  reviewAnalytics.ts
  leadAnalytics.ts
  index.ts

components/analytics/
  KPIMetric.tsx
  TrendIndicator.tsx
  Sparkline.tsx
  OperationalChart.tsx
  DistributionChart.tsx
  AnalyticsPanel.tsx
  AnalyticsGrid.tsx
  AnalyticsSection.tsx
  index.ts

components/leads/
  LeadsAnalyticsHeader.tsx
```
