# Card Architecture

## Purpose

Defines the universal card and panel ecosystem — variants, hierarchy, elevation, spacing, interaction, and composition patterns.

**Source:** `components/ui/Card.tsx` + `components/cards/`

---

## Design Intent

Cards are **premium operational hardware surfaces** — layered, modular, engineered, never flat or generic.

Aligned with:
- `MATERIALITY-SYSTEM.md` — glassmorphism, floating surfaces, depth
- `OPERATIONAL-HIERARCHY.md` — tier-based visual emphasis
- `INTERACTION-PHILOSOPHY.md` — restrained hover, mechanical feel

---

## Card Variants

| Variant | Materiality | Use Case | Default Elevation |
|---------|-------------|----------|-----------------|
| `glass` | Soft glass + blur | General containers | None |
| `structured` | Subtle glass, minimal blur | Settings, nested content, config | None |
| `operational` | Gradient glass + accent border | Workflows, tool cards, review cards | Subtle on hover |
| `executive` | Strong blur + panel shadow | Hero panels, mission control | Panel shadow |
| `metric` | Clean glass + subtle shadow | KPIs, operational metrics | Subtle |
| `analytics` | Accent gradient + shadow | Data scanning, analytics rows | Subtle |
| `ai` | Accent atmosphere gradient | AI workspaces, Brain panels | None |
| `inset` | Recessed dark overlay | Nested content within cards | None |

---

## Hierarchy System

### Tier 1 — Primary Focus
- `executive` — hero/overview panels
- `metric` — primary operational metrics
- Strongest contrast, largest typography inside

### Tier 2 — Supporting Context
- `operational` — workflow cards, tool cards
- `analytics` — data scanning surfaces
- `ai` — AI configuration panels

### Tier 3 — Passive/Nested
- `structured` — grouped content, settings rows
- `glass` — lightweight containers
- `inset` — recessed nested blocks

### Alert Surfaces
- `AlertPanel` — severity-driven (info, warning, destructive, success)
- Sits at Tier 2 attention level

---

## Elevation Rules

| Level | Token/Class | When to Use |
|-------|-------------|-------------|
| None | default | Structured, inset, nested content |
| Subtle | `shadow-subtle` | Metrics, analytics (auto on metric/analytics variants) |
| Panel | `shadow-panel` | Executive cards (auto on executive variant) |
| Floating | `shadow-elevated` | Optional explicit elevation prop |

**Rules:**
1. Only one elevation level per visual layer — never stack competing shadows
2. Executive > Metric > Operational > Structured
3. Hover elevation via `interactive="hover"` — adds accent border glow, not larger shadows
4. Never use arbitrary `shadow-[0_0_60px_rgba(...)]` — use `shadow-accent-soft`

---

## Spacing System

| Token | Value | Usage |
|-------|-------|-------|
| `--spacing-card-gap` | 1.25rem | Metric/analytics grid gaps |
| `--spacing-card-gap-lg` | 1.5rem | Operational panel grid gaps |
| `--spacing-card-inner` | 1.5rem | Internal section spacing reference |

### Padding Variants

| Padding | Value | Use Case |
|---------|-------|----------|
| `none` | 0 | Custom internal layout |
| `sm` | p-4 | Compact cards, badges area |
| `md` | p-6 | Metrics, analytics, structured |
| `lg` | p-8 | Operational cards (default) |
| `xl` | p-10 | Executive hero panels |

---

## Interaction Behavior

| Mode | Behavior | Use Case |
|------|----------|----------|
| `none` | Static surface | Panels, nested content |
| `hover` | `hover-lift-subtle` (1.005 scale) + accent border + soft glow | Clickable cards, links |
| `active` | Accent border + focus ring | Currently selected state |

**Rules:**
1. Never use `hover:scale-[1.03]` or larger — restraint required
2. Interactive cards must have clear affordance (cursor, hover state)
3. No motion on alert or inset surfaces
4. Transition: `transition-operational` (300ms) on all cards

---

## Composition Patterns

### Slot Components

```
Card (variant, padding, interactive)
├── CardHeader (flex row)
│   ├── Label / title
│   └── CardIcon / LiveIndicator
├── CardContent (flex-1 body)
├── CardFooter (border-top section)
└── CardMetric (composed metric card)
```

### Specialized Compositions

| Component | Composes | Purpose |
|-----------|----------|---------|
| `CardMetric` | Card metric + Label + Metric + CardIcon | KPI display |
| `AnalyticsCard` | Card analytics + hover | Review analytics |
| `OperationalCard` | Card operational + CardTitle + footer | Tool/workflow cards |
| `ExecutiveCard` | Card executive | Hero panels |
| `GlassCard` | Card glass | Lightweight wrapper |
| `StructuredCard` | Card structured | Config/settings |
| `AlertPanel` | Card structured + severity | Alerts |
| `AIPanel` | Card ai + header + content | AI workspaces |
| `AIInset` | Card inset | Nested in AI panels |

### Grid Layouts (`CardGrid`)

| Layout | Columns | Use Case |
|--------|---------|----------|
| `metrics` | 1 → 2 → 4 | Dashboard/leads KPIs |
| `analytics` | 1 → 2 → 5 | Review analytics |
| `operational` | 1 → 2 | Tool grid, brain forms |
| `workflows` | 1 → 3 | Dashboard workflows |
| `stack` | 1 | Full-width sections |

---

## Composition Examples

### Metric KPI
```tsx
<CardGrid layout="metrics">
  <CardMetric label="Total Leads" value={42} icon={Users} />
</CardGrid>
```

### Operational Tool Card
```tsx
<OperationalCard
  title="Website Chatbot"
  description="Deploy AI chatbot"
  icon={MessageSquare}
  href="/dashboard/tools/chatbot"
  footer={<Badge variant="success">Active</Badge>}
/>
```

### AI Configuration Panel
```tsx
<AIPanel title="Services Offered" label="Brain Memory">
  <Textarea ... />
</AIPanel>
```

### Alert
```tsx
<AlertPanel
  severity="warning"
  title="Configuration Required"
  message="Business phone not configured."
  icon={AlertTriangle}
/>
```

---

## Extension Guidance

### Adding a New Card Variant
1. Add to `cardVariants` in `components/ui/Card.tsx`
2. Document in this file with tier, elevation, use case
3. Never add page-specific inline glass recipes

### Adding a New Composed Card
1. Create in `components/cards/`
2. Compose from `Card` + slot components
3. Export from `components/cards/index.ts`
4. Use existing padding/radius tokens

### When to Use Surface vs Card
- **Card** — floating operational widgets, metrics, interactive surfaces
- **Surface** — layout containers, atmospheric backgrounds, non-card regions
- **Panel** — header/footer structured sections (uses structured variant internally)

### Anti-Patterns
- ❌ Inline `bg-white/[0.04] rounded-[32px]` on pages
- ❌ Per-component rainbow gradients
- ❌ Arbitrary hover shadows
- ❌ Multiple elevation levels on nested cards
- ❌ `hover:scale-105` or larger

---

## File Structure

```
components/ui/Card.tsx          — Core variant system (CVA)
components/cards/
  CardComposition.tsx         — Slots: Header, Content, Footer, Icon, Metric, Grid
  AlertPanel.tsx              — Severity alert surfaces
  AIPanel.tsx                 — AI workspace panels
  OperationalCard.tsx         — Workflow/tool cards
  AnalyticsCard.tsx           — Analytics metric cards
  ExecutiveCard.tsx           — Executive + Glass + Structured wrappers
  index.ts                    — Barrel export
```

---

## Migration Map

| Legacy Pattern | Replacement |
|----------------|-------------|
| `rounded-[32px] border-cyan-500/10 bg-gradient-to-br from-white/[0.05]` | `<Card variant="operational">` |
| `rounded-3xl bg-white/[0.03] border-white/10 p-6` | `<Card variant="metric" padding="md">` or `<CardMetric>` |
| `rounded-[36px] from-cyan-500/10 to-purple-500/10` | `<ExecutiveCard>` |
| Rainbow tool gradients | `<OperationalCard>` + `<Badge>` |
| Inline alert divs | `<AlertPanel severity="...">` |
| Brain form cards | `<AIPanel>` + `<Textarea>` |
