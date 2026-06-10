# Design Tokens Reference

## Purpose

Complete reference for all design tokens in the Northside Intelligence UI foundation.

**Source file:** `ai-dashboard/styles/tokens.css`

---

## Colors — Atmosphere

| Token | Value | Utility | Use Case |
|-------|-------|---------|----------|
| `--color-midnight` | `#020617` | `bg-midnight` | Primary background |
| `--color-midnight-deep` | `#000000` | `bg-midnight-deep` | Deep background gradient end |
| `--color-slate-atmosphere` | `#0f172a` | `bg-slate-atmosphere` | Atmospheric gradient |
| `--color-charcoal` | `#18181b` | `bg-charcoal` | Structured surfaces |
| `--color-graphite` | `#27272a` | `bg-graphite` | Secondary surfaces |
| `--color-titanium` | `#3f3f46` | `bg-titanium` | Tertiary surfaces |
| `--color-foreground` | `#ffffff` | `text-foreground` | Primary text |
| `--color-muted` | `#a1a1aa` | `text-muted` | Body text |
| `--color-muted-subtle` | `#71717a` | `text-muted-subtle` | Secondary text |
| `--color-muted-quiet` | `#52525b` | `text-muted-quiet` | Tertiary text |

---

## Colors — Accent (Electric Blue)

| Token | Value | Utility | Use Case |
|-------|-------|---------|----------|
| `--color-accent` | `#22d3ee` | `bg-accent`, `text-accent` | Primary accent |
| `--color-accent-bright` | `#06b6d4` | `bg-accent-bright` | Bright accent |
| `--color-accent-deep` | `#0891b2` | `bg-accent-deep` | Deep accent |
| `--color-accent-muted` | `#67e8f9` | `text-accent-muted` | Accent text |
| `--color-accent-glow` | `rgb(34 211 238 / 0.35)` | — | Shadow glow |
| `--color-accent-surface` | `rgb(34 211 238 / 0.1)` | `bg-accent-surface` | Accent backgrounds |
| `--color-accent-border` | `rgb(34 211 238 / 0.2)` | `border-accent-border` | Accent borders |
| `--color-accent-focus` | `rgb(34 211 238 / 0.4)` | `ring-accent-focus` | Focus rings |

**Usage rule:** Accent remains intentional, hierarchical, and restrained per MATERIALITY-SYSTEM.md.

---

## Colors — Semantic

| Token | Utility | Use Case |
|-------|---------|----------|
| `--color-destructive` | `text-destructive` | Destructive actions |
| `--color-destructive-surface` | `bg-destructive-surface` | Destructive backgrounds |
| `--color-destructive-border` | `border-destructive-border` | Destructive borders |
| `--color-success` | `text-success` | Success states |
| `--color-success-surface` | `bg-success-surface` | Success backgrounds |
| `--color-warning` | `text-warning` | Warning states |
| `--color-warning-surface` | `bg-warning-surface` | Warning backgrounds |

---

## Colors — Glass Opacity Tiers

| Token | Opacity | Utility | Hierarchy |
|-------|---------|---------|-----------|
| `--color-glass-subtle` | 3% | `bg-glass-subtle` | Tier 3 — passive |
| `--color-glass-soft` | 4% | `bg-glass-soft` | Tier 2 — supporting |
| `--color-glass-medium` | 5% | `bg-glass-medium` | Tier 2 — hover/active |
| `--color-glass-strong` | 8% | `bg-glass-strong` | Tier 1 — emphasis |
| `--color-glass-border` | 10% white | `border-glass-border` | Standard border |
| `--color-glass-border-accent` | 10% cyan | `border-glass-border-accent` | Accent border |
| `--color-overlay-dark` | 30% black | `bg-overlay-dark` | Input backgrounds |
| `--color-overlay-darker` | 40% black | `bg-overlay-darker` | Icon buttons |
| `--color-overlay-nav` | 60% black | `bg-overlay-nav` | Navigation surfaces |

---

## Typography Scale

| Token | Size | Utility | Use Case |
|-------|------|---------|----------|
| `--text-display` | 6rem | `text-display` | Hero displays |
| `--text-hero` | 3rem | `text-hero` | Page heroes |
| `--text-title` | 1.5rem | `text-title` | Section titles |
| `--text-body-lg` | 1.125rem | `text-body-lg` | Large body |
| `--text-body` | 1rem | `text-body` | Standard body |
| `--text-body-sm` | 0.875rem | `text-body-sm` | Small body |
| `--text-caption` | 0.75rem | `text-caption` | Captions, labels |
| `--text-metric-xl` | 3.75rem | `text-metric-xl` | Large metrics |
| `--text-metric-lg` | 2.25rem | `text-metric-lg` | Medium metrics |
| `--text-metric` | 1.875rem | `text-metric` | Standard metrics |

### Letter Spacing

| Token | Value | Utility | Use Case |
|-------|-------|---------|----------|
| `--tracking-label-wide` | 0.45em | `tracking-label-wide` | Hero labels |
| `--tracking-label` | 0.3em | `tracking-label` | Standard labels |
| `--tracking-label-tight` | 0.2em | `tracking-label-tight` | Compact labels |
| `--tracking-tight` | -0.06em | — | Display headings |

---

## Spacing Scale

| Token | Value | Utility |
|-------|-------|---------|
| `--spacing-0` | 0 | `p-0`, `m-0`, `gap-0` |
| `--spacing-1` | 0.25rem | `p-1`, `gap-1` |
| `--spacing-2` | 0.5rem | `p-2`, `gap-2` |
| `--spacing-3` | 0.75rem | `p-3`, `gap-3` |
| `--spacing-4` | 1rem | `p-4`, `gap-4` |
| `--spacing-5` | 1.25rem | `p-5`, `gap-5` |
| `--spacing-6` | 1.5rem | `p-6`, `gap-6` |
| `--spacing-8` | 2rem | `p-8`, `gap-8` |
| `--spacing-10` | 2.5rem | `p-10`, `gap-10` |
| `--spacing-12` | 3rem | `p-12`, `gap-12` |
| `--spacing-14` | 3.5rem | `p-14`, `gap-14` |
| `--spacing-16` | 4rem | `p-16`, `gap-16` |
| `--spacing-20` | 5rem | `p-20`, `gap-20` |
| `--spacing-24` | 6rem | `p-24`, `gap-24` |

### Layout Spacing

| Token | Value | Use Case |
|-------|-------|----------|
| `--spacing-panel` | 2rem | Standard panel padding |
| `--spacing-panel-lg` | 2.5rem | Large panel padding |
| `--spacing-section` | 5rem | Section gaps |
| `--spacing-section-lg` | 6.25rem | Large section gaps |
| `--spacing-nav-item` | 1rem | Navigation item padding |
| `--spacing-input-y` | 1.25rem | Input vertical padding |
| `--spacing-input-x` | 1.25rem | Input horizontal padding |

---

## Border Radius

| Token | Value | Utility | Use Case |
|-------|-------|---------|----------|
| `--radius-sm` | 0.75rem | `rounded-sm` | Small elements |
| `--radius-md` | 1rem | `rounded-md` | Buttons, inputs |
| `--radius-lg` | 1.5rem | `rounded-lg` | Medium containers |
| `--radius-panel` | 1.875rem | `rounded-panel` | Navigation panels |
| `--radius-card` | 2.25rem | `rounded-card` | Dashboard cards |
| `--radius-hero` | 2.5rem | `rounded-hero` | Hero panels |
| `--radius-full` | 9999px | `rounded-full` | Badges, pills |

---

## Shadows

| Token | Utility | Use Case |
|-------|---------|----------|
| `--shadow-subtle` | `shadow-subtle` | Subtle elevation |
| `--shadow-panel` | `shadow-panel` | Panel depth |
| `--shadow-elevated` | `shadow-elevated` | Strong elevation |
| `--shadow-accent` | `shadow-accent` | Primary button glow |
| `--shadow-accent-soft` | `shadow-accent-soft` | Nav/icon glow |
| `--shadow-nav` | `shadow-nav` | Navigation shadow |

---

## Blur

### Glass Blur

| Token | Value | Utility | Use Case |
|-------|-------|---------|----------|
| `--blur-glass-sm` | 4px | `backdrop-blur-glass-sm` | Structured surfaces |
| `--blur-glass` | 24px | `backdrop-blur-glass` | Standard glass |
| `--blur-glass-lg` | 40px | `backdrop-blur-glass-lg` | Elevated/nav glass |

### Atmospheric Blur

| Token | Value | Utility | Use Case |
|-------|-------|---------|----------|
| `--blur-atmospheric-sm` | 100px | `blur-atmospheric-sm` | Small orbs |
| `--blur-atmospheric` | 120px | `blur-atmospheric` | Standard orbs |
| `--blur-atmospheric-md` | 140px | `blur-atmospheric-md` | Medium orbs |
| `--blur-atmospheric-lg` | 160px | `blur-atmospheric-lg` | Large orbs |
| `--blur-atmospheric-xl` | 180px | `blur-atmospheric-xl` | XL orbs |

---

## Motion

### Durations

| Token | Value | Utility | Use Case |
|-------|-------|---------|----------|
| `--duration-instant` | 100ms | — | Micro feedback |
| `--duration-fast` | 200ms | `transition-fast` | Hover states |
| `--duration-normal` | 300ms | `transition-operational` | Standard transitions |
| `--duration-slow` | 500ms | — | Panel reveals |
| `--duration-panel` | 700ms | `transition-panel` | Auth/page transitions |

### Easing

| Token | Value | Character |
|-------|-------|-----------|
| `--ease-operational` | `cubic-bezier(0.4, 0, 0.2, 1)` | Standard |
| `--ease-enter` | `cubic-bezier(0, 0, 0.2, 1)` | Enter animations |
| `--ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Exit animations |

### Motion Utilities

| Utility | Behavior |
|---------|----------|
| `transition-operational` | 300ms all properties |
| `transition-fast` | 200ms all properties |
| `transition-panel` | 700ms opacity + transform |
| `hover-lift` | Scale 1.01 on hover |
| `hover-lift-subtle` | Scale 1.005 on hover |

---

## Z-Index

| Token | Value | Utility | Layer |
|-------|-------|---------|-------|
| `--z-base` | 0 | `z-base` | Base content |
| `--z-raised` | 10 | `z-raised` | Raised content |
| `--z-dropdown` | 40 | `z-dropdown` | Dropdowns |
| `--z-nav` | 50 | `z-nav` | Navigation |
| `--z-overlay` | 100 | `z-overlay` | Overlays, compass nav |
| `--z-modal` | 110 | `z-modal` | Modals |
| `--z-toast` | 120 | `z-toast` | Toast notifications |

---

## Component Sizes

| Token | Value | Utility | Use Case |
|-------|-------|---------|----------|
| `--size-nav-trigger` | 3.5rem | `size-nav-trigger` | Compass button |
| `--size-icon-button` | 2.5rem | `size-icon-button` | Standard icon button |
| `--size-icon-button-lg` | 3.5rem | `size-icon-button-lg` | Large icon button |
| `--width-nav-dropdown` | 17.5rem | `w-nav-dropdown` | Nav dropdown width |

---

## Custom Utilities (globals.css)

| Utility | Purpose |
|---------|---------|
| `bg-atmosphere` | Radial gradient background |
| `bg-atmosphere-accent` | Accent radial overlays |
| `bg-grid-subtle` | Subtle grid pattern overlay |
| `animate-chart-draw` | SVG chart stroke reveal |
| `animate-metric-enter` | Metric value fade-in |
| `h-chart-sm/md/lg` | Chart height utilities |
| `gap-analytics-gap` | Analytics grid spacing |
| `transition-touch` | Touch press feedback |
| `min-h-touch` / `size-touch` | 44px touch targets |
| `safe-area-top/bottom` | Notch/home indicator padding |
| `mobile-drawer-enter` | Mobile drawer slide animation |
| `scrollbar-none` | Hide scrollbars on horizontal strips |

---

## Analytics Tokens

| Token | Value | Use Case |
|-------|-------|----------|
| `--spacing-analytics-gap` | 1.25rem | KPI grid gaps |
| `--spacing-analytics-gap-lg` | 1.5rem | Chart panel gaps |
| `--spacing-analytics-section` | 2rem | Section rhythm |
| `--height-chart-sm` | 2rem | Sparkline height |
| `--height-chart-md` | 7.5rem | Panel chart height |
| `--height-chart-lg` | 12rem | Large chart height |
| `--color-chart-line` | accent | Chart stroke |
| `--color-chart-fill` | accent 8% | Chart area fill |
| `--color-chart-grid` | white 6% | Grid lines |
| `--duration-chart-draw` | 800ms | SVG draw animation |
| `--duration-metric-enter` | 400ms | Metric fade-in |

---

## Mobile Tokens

| Token | Value | Use Case |
|-------|-------|----------|
| `--size-touch-target` | 2.75rem | Minimum touch target (44px) |
| `--spacing-mobile-gap` | 1rem | Mobile grid gaps |
| `--spacing-mobile-section` | 1.5rem | Mobile section rhythm |
| `--height-mobile-nav` | 4.5rem | Bottom nav height |
| `--duration-touch` | 150ms | Touch press feedback |

---

## Extension Guidelines

1. Add new tokens to `styles/tokens.css` under the appropriate category
2. Use semantic naming: `--color-{role}`, `--spacing-{context}`, `--duration-{speed}`
3. Never add arbitrary values to components — extend tokens first
4. Document new tokens in this reference
5. Group related tokens together in the source file
