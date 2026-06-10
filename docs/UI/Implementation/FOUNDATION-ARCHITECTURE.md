# Foundation Architecture Plan

## Purpose

Defines the primitive systems, token structure, composition strategy, and scalability approach for the Northside Intelligence UI ecosystem.

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     PHILOSOPHY LAYER                         │
│  docs/UI/Philosophy/* · Goals/* · Instructions/*            │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      TOKEN LAYER                             │
│  styles/tokens.css (@theme) → Tailwind utilities            │
│  app/globals.css → base reset, typography/motion utilities  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    UTILITY LAYER                             │
│  lib/utils.ts → cn() class composition                      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   PRIMITIVE LAYER                            │
│  components/ui/* → Button, Input, Surface, Typography, etc. │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   COMPOSITION LAYER                          │
│  Domain components, pages, layouts                          │
└─────────────────────────────────────────────────────────────┘
```

---

## Primitive Systems

### 1. Token System
**Location:** `ai-dashboard/styles/tokens.css`

Centralized design tokens via Tailwind v4 `@theme` directive. All visual values derive from this single source.

Categories:
- Colors (atmosphere, accent, semantic, glass opacity tiers)
- Typography (scale, tracking, weights)
- Spacing (scale + layout-specific)
- Border radius (engineered tiers)
- Shadows (hierarchy)
- Blur (glass + atmospheric)
- Motion (duration, easing)
- Z-index (layering)
- Component sizes

### 2. Typography System
**Location:** `components/ui/Typography.tsx`

| Component | Purpose | Hierarchy Tier |
|-----------|---------|----------------|
| `Heading` | Page/section titles | Tier 1 |
| `Label` | Operational labels | Tier 2 |
| `Text` | Body copy | Tier 2–3 |
| `Metric` | Dashboard metrics | Tier 1 |
| `NavLabel` | Navigation items | Tier 2 |

### 3. Spacing System
**Location:** `styles/tokens.css` → `--spacing-*`

Global scale (0–24) plus semantic tokens:
- `--spacing-panel`, `--spacing-panel-lg`
- `--spacing-section`, `--spacing-section-lg`
- `--spacing-nav-item`, `--spacing-input-x/y`

### 4. Surface System
**Location:** `components/ui/Surface.tsx`, `Panel.tsx`, `Card.tsx`

| Variant | Materiality | Use Case |
|---------|-------------|----------|
| `glass` | Restrained glassmorphism | General containers |
| `elevated` | Strong depth + shadow | Auth panels, modals |
| `structured` | Grounded, systematic | Settings, config |
| `operational` | Gradient glass + accent border | Dashboard cards |
| `nav` | Dark overlay + blur | Navigation dropdowns |
| `inset` | Recessed dark surface | Icon containers |

### 5. Motion System
**Location:** `styles/tokens.css` + `app/globals.css` utilities

| Token | Duration | Use Case |
|-------|----------|----------|
| `--duration-instant` | 100ms | Micro feedback |
| `--duration-fast` | 200ms | Hover states |
| `--duration-normal` | 300ms | Standard transitions |
| `--duration-slow` | 500ms | Panel reveals |
| `--duration-panel` | 700ms | Page/auth transitions |

Utilities: `transition-operational`, `transition-fast`, `transition-panel`, `hover-lift`, `hover-lift-subtle`

### 6. Shadow + Blur System
**Location:** `styles/tokens.css`

Shadow hierarchy: `subtle` → `panel` → `elevated` → `accent` → `accent-soft`

Blur hierarchy:
- Glass: `sm` (4px) → `glass` (24px) → `lg` (40px)
- Atmospheric: `sm` (100px) → `xl` (180px)

### 7. Button System
**Location:** `components/ui/Button.tsx`, `IconButton.tsx`

| Variant | Hierarchy | Use Case |
|---------|-----------|----------|
| `primary` | Tier 1 action | Main CTAs |
| `secondary` | Tier 2 action | Alternative actions |
| `destructive` | Weighty action | Delete, remove |
| `ghost` | Tier 3 action | Text links, toggles |
| `operational` | Tier 2 action | Tool actions |
| `nav` | Navigation | Nav dropdown items |

### 8. Input System
**Location:** `components/ui/Input.tsx`, `Textarea.tsx`, `Select.tsx`, `SearchInput.tsx`

All form controls share:
- Glass border treatment
- Dark overlay background
- Accent focus ring
- Operational sizing
- Never native/default appearance

---

## Token Structure

```css
@theme {
  /* Semantic naming: --color-{role} */
  --color-midnight: #020617;
  --color-accent: #22d3ee;
  --color-glass-soft: rgb(255 255 255 / 0.04);

  /* Scale naming: --spacing-{step} */
  --spacing-4: 1rem;

  /* Component naming: --size-{component}-{property} */
  --size-icon-button-lg: 3.5rem;

  /* Motion naming: --duration-{speed} */
  --duration-normal: 300ms;
}
```

Tailwind v4 auto-generates utilities from `@theme` tokens:
- `--color-accent` → `bg-accent`, `text-accent`, `border-accent`
- `--spacing-8` → `p-8`, `m-8`, `gap-8`
- `--radius-card` → `rounded-card`
- `--shadow-panel` → `shadow-panel`
- `--blur-glass` → `blur-glass`, `backdrop-blur-glass`
- `--z-overlay` → `z-overlay`

---

## Composition Strategy

### Class Composition
All primitives use `cn()` from `lib/utils.ts`:
```tsx
className={cn(variantClasses, className)}
```

### Variant Composition
All interactive primitives use CVA (`class-variance-authority`):
```tsx
const buttonVariants = cva(baseClasses, { variants: { ... } });
```

### Surface Composition
Surfaces compose from token utilities, never arbitrary values:
```tsx
<Surface variant="elevated" radius="hero" padding="xl">
  <Label>Section</Label>
  <Heading level="hero">Title</Heading>
  <Text variant="body-lg">Description</Text>
</Surface>
```

### Page Composition Pattern
```tsx
<div className="bg-midnight min-h-screen">
  <AtmosphericOrb tone="accent" blur="lg" />
  <Surface variant="elevated" radius="hero">
    {/* content */}
  </Surface>
</div>
```

---

## Scalability Strategy

### Adding New Tokens
1. Add to `styles/tokens.css` under appropriate category
2. Document in `TOKENS-REFERENCE.md`
3. Use via Tailwind utility (auto-generated)

### Adding New Primitives
1. Create in `components/ui/`
2. Use CVA for variants
3. Reference tokens only (no magic numbers)
4. Export from `components/ui/index.ts`
5. Document in `PRIMITIVES-REFERENCE.md`

### Migrating Legacy Pages
1. Identify duplicated recipes in page
2. Replace with primitive components
3. Remove arbitrary values
4. Verify visual parity
5. Document migration in sprint summary

### Extension Guidelines
- **Never** add arbitrary Tailwind values to pages
- **Always** extend tokens before adding one-off styles
- **Prefer** composing existing primitives over creating page-specific components
- **Document** every new variant with purpose and use case

---

## Dependencies

| Package | Purpose |
|---------|---------|
| `tailwindcss` v4 | CSS-first styling with `@theme` |
| `class-variance-authority` | Variant composition |
| `clsx` + `tailwind-merge` | Class merging via `cn()` |
| `next/font` | Inter typeface loading |
| `lucide-react` | Icon system (existing) |

---

## File Ownership

| Path | Owner | Purpose |
|------|-------|---------|
| `styles/tokens.css` | Foundation | All design tokens |
| `app/globals.css` | Foundation | Base reset, custom utilities |
| `lib/utils.ts` | Foundation | Class composition |
| `components/ui/*` | Foundation | UI primitives |
| `components/*` | Domain | Business components |
| `app/**/page.tsx` | Pages | Route implementations |

---

## Performance Considerations

- Tailwind v4 `@theme` generates only used utilities (tree-shaken)
- CVA variants are compile-time, zero runtime overhead
- `next/font` optimizes font loading with `display: swap`
- Atmospheric orbs use `pointer-events-none` and `aria-hidden`
- No CSS-in-JS runtime

---

## Future Extension Points

| Sprint | Extension |
|--------|-----------|
| SPRINT-02 | Nav primitives, sidebar system |
| SPRINT-03 | Dashboard layout, metric grids |
| SPRINT-04 | Card variants, widget system |
| SPRINT-05 | Form layouts, validation states |
| SPRINT-06 | AI panel surfaces |
| SPRINT-07 | Chart/analytics styling |
| SPRINT-08 | Responsive breakpoints, mobile tokens |
