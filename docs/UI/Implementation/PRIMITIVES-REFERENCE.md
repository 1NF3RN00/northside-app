# UI Primitives Reference

## Purpose

Complete reference for all UI primitive components in the Northside Intelligence foundation.

**Import path:** `@/components/ui`

---

## Button

**File:** `components/ui/Button.tsx`

### Purpose
Unified action system for all operational interactions.

### Variants

| Variant | Visual | Hierarchy | Use Case |
|---------|--------|-----------|----------|
| `primary` | Gradient cyan→blue, black text, accent shadow | Tier 1 | Main CTAs |
| `secondary` | Accent border + surface, cyan text | Tier 2 | Alternative actions |
| `destructive` | Red border + surface | Weighty | Delete, remove |
| `ghost` | Transparent, muted text | Tier 3 | Text links, toggles |
| `operational` | Glass border + surface | Tier 2 | Tool actions |
| `nav` | Full-width, hover glass | Navigation | Nav dropdown items |

### Sizes

| Size | Padding | Use Case |
|------|---------|----------|
| `sm` | px-4 py-3 | Compact actions |
| `md` | px-5 py-5 | Standard (default) |
| `lg` | px-8 py-5 | Hero CTAs |
| `icon` | 2.5rem square | Icon-only |
| `icon-lg` | 3.5rem square | Large icon |

### Props

| Prop | Type | Default |
|------|------|---------|
| `variant` | See variants | `primary` |
| `size` | See sizes | `md` |
| `fullWidth` | boolean | false |
| `disabled` | boolean | false |

### Usage

```tsx
import { Button } from "@/components/ui";

<Button variant="primary" size="lg">Enter Workspace</Button>
<Button variant="secondary" fullWidth>Continue With Magic Link</Button>
<Button variant="ghost">No account? Create one.</Button>
```

### Accessibility
- Focus visible ring via `focus-visible:ring-2 ring-accent-focus`
- Disabled state prevents interaction and reduces opacity

---

## IconButton

**File:** `components/ui/IconButton.tsx`

### Purpose
Compact icon-only action primitive for navigation triggers and tool actions.

### Variants

| Variant | Visual | Use Case |
|---------|--------|----------|
| `default` | Dark overlay + blur + shadow | Compass nav trigger |
| `ghost` | Subtle glass | Secondary icon actions |
| `accent` | Accent surface + border | Accent icon actions |

### Sizes: `sm` (2rem), `md` (2.5rem), `lg` (3.5rem)

### Usage

```tsx
import { IconButton } from "@/components/ui";

<IconButton size="lg" title="Navigation">
  <CompassIcon />
</IconButton>
```

---

## Input

**File:** `components/ui/Input.tsx`

### Purpose
Operational text input. Never feels native/default.

### Styling
- Glass border, dark overlay background
- Accent focus border
- Operational padding (px-5 py-5)
- Large text (text-body-lg)

### Props

| Prop | Type | Default |
|------|------|---------|
| `inputSize` | `md` \| `sm` | `md` |
| Standard HTML input props | — | — |

### Usage

```tsx
import { Input } from "@/components/ui";

<Input placeholder="Email Address" value={email} onChange={...} />
<Input type="password" placeholder="Password" />
```

---

## Textarea

**File:** `components/ui/Textarea.tsx`

### Purpose
Multi-line operational input for brain, configuration, notes.

### Styling
Same treatment as Input with `min-h-[120px]` and vertical resize.

---

## Select

**File:** `components/ui/Select.tsx`

### Purpose
Operational dropdown selector. Never feels native/default.

### Styling
- `appearance-none` removes native styling
- Same glass treatment as Input

---

## SearchInput

**File:** `components/ui/SearchInput.tsx`

### Purpose
Unified search field with integrated search icon.

### Usage

```tsx
import { SearchInput } from "@/components/ui";

<SearchInput placeholder="Search leads..." />
```

---

## Surface

**File:** `components/ui/Surface.tsx`

### Purpose
Core materiality primitive for all container types.

### Variants

| Variant | Materiality | Use Case |
|---------|-------------|----------|
| `glass` | Soft glass + blur | General containers |
| `elevated` | Glass + strong shadow | Auth panels, modals |
| `structured` | Subtle glass, minimal blur | Settings, config |
| `operational` | Gradient glass + accent border | Dashboard cards |
| `nav` | Dark overlay + strong blur | Navigation dropdowns |
| `inset` | Recessed dark surface | Icon containers |

### Radius Options

| Radius | Token | Use Case |
|--------|-------|----------|
| `sm` | 0.75rem | Small elements |
| `md` | 1rem | Buttons, chips |
| `lg` | 1.5rem | Medium containers |
| `panel` | 1.875rem | Navigation panels |
| `card` | 2.25rem | Dashboard cards |
| `hero` | 2.5rem | Hero panels |

### Padding Options: `none`, `sm` (p-4), `md` (p-6), `lg` (p-8), `xl` (p-10)

### Usage

```tsx
import { Surface } from "@/components/ui";

<Surface variant="elevated" radius="hero" padding="xl">
  {children}
</Surface>
```

---

## Panel

**File:** `components/ui/Panel.tsx`

### Purpose
Structured operational container with optional header/footer sections.

### Props

| Prop | Type | Purpose |
|------|------|---------|
| `header` | ReactNode | Header section with bottom border |
| `footer` | ReactNode | Footer section with top border |

Defaults to `variant="structured"`, `radius="panel"`, `padding="md"`.

---

## Card

**File:** `components/ui/Card.tsx`

### Purpose
Floating operational widget for metrics and content blocks.

### Props

| Prop | Type | Purpose |
|------|------|---------|
| `interactive` | boolean | Adds hover-lift-subtle + cursor-pointer |

Defaults to `variant="operational"`, `radius="card"`, `padding="lg"`.

---

## Typography

**File:** `components/ui/Typography.tsx`

### Heading

| Level | Size | Use Case |
|-------|------|----------|
| `display` | 6rem | Hero displays |
| `hero` | 3rem | Page heroes |
| `title` | 1.5rem | Section titles |
| `subtitle` | 1.125rem bold | Subtitles |

```tsx
<Heading level="display" as="h1">Welcome Aboard.</Heading>
<Heading level="hero" as="h2">Access Workspace</Heading>
```

### Text

| Variant | Style | Use Case |
|---------|-------|----------|
| `body` | Standard muted | Body copy |
| `body-lg` | Large muted | Descriptions |
| `caption` | Small subtle | Captions |
| `muted` | Small subtle | Secondary info |
| `accent` | Accent colored | Highlighted text |

### Label

| Size | Tracking | Use Case |
|------|----------|----------|
| `sm` | Tight | Compact labels |
| `md` | Standard | Section labels |
| `lg` | Wide | Hero labels |

| Tone | Color |
|------|-------|
| `accent` | Cyan accent |
| `muted` | Subtle gray |

```tsx
<Label size="lg">AI OPERATING SYSTEM</Label>
<Label tone="muted">Secure Authentication</Label>
```

### Metric

| Size | Use Case |
|------|----------|
| `sm` | Inline metrics |
| `md` | Standard dashboard metrics |
| `lg` | Hero metrics |

```tsx
<Metric size="lg">1,247</Metric>
```

### NavLabel

```tsx
<NavLabel title="Dashboard" subtitle="Open Dashboard" />
```

---

## Badge

**File:** `components/ui/Badge.tsx`

### Purpose
Status and classification indicators.

### Variants

| Variant | Color | Use Case |
|---------|-------|----------|
| `default` | Glass | Neutral status |
| `accent` | Cyan | Accent status |
| `success` / `positive` | Green | Positive sentiment |
| `warning` / `mixed` | Yellow | Mixed/warning |
| `destructive` / `negative` | Red | Negative/critical |
| `low` | Cyan | Low urgency |
| `medium` | Yellow | Medium urgency |
| `high` | Red | High urgency |

```tsx
<Badge variant="positive">positive</Badge>
<Badge variant="high">high</Badge>
```

---

## AtmosphericOrb

**File:** `components/ui/AtmosphericOrb.tsx`

### Purpose
Background depth and immersion layer for executive environment.

### Props

| Prop | Options | Default |
|------|---------|---------|
| `tone` | `accent`, `blue` | `accent` |
| `blur` | `sm`, `md`, `lg`, `xl` | `lg` |
| `size` | `md` (500px), `lg` (700px) | `lg` |

Always use with absolute positioning and `aria-hidden="true"`.

```tsx
<AtmosphericOrb tone="accent" blur="lg" size="lg" className="top-[-250px] right-[-200px]" />
```

---

## Spinner / LoadingState

**File:** `components/ui/Spinner.tsx`

### Spinner

| Size | Dimensions |
|------|------------|
| `sm` | 1rem |
| `md` | 1.5rem |
| `lg` | 2rem |

### LoadingState
Full-screen loading with spinner and message. Used as Suspense fallback.

```tsx
<Suspense fallback={<LoadingState message="Loading workspace..." />}>
```

---

## Composition Examples

### Auth Panel
```tsx
<Surface variant="elevated" radius="hero" padding="xl">
  <Label tone="muted">Secure Authentication</Label>
  <Heading level="hero" as="h2">Access Workspace</Heading>
  <Text variant="body-lg">Continue into your AI operating system.</Text>
  <Input placeholder="Email Address" />
  <Input type="password" placeholder="Password" />
  <Button fullWidth>Access Dashboard</Button>
  <Button fullWidth variant="secondary">Continue With Magic Link</Button>
</Surface>
```

### Metric Card
```tsx
<Card interactive>
  <Label>Active Leads</Label>
  <Metric size="lg">1,247</Metric>
  <Text variant="caption">+12% this week</Text>
</Card>
```

### Navigation Item
```tsx
<Button variant="nav">
  <Surface variant="inset" radius="md" padding="none" className="flex size-10 items-center justify-center">
    <Icon size={18} className="text-accent-muted" />
  </Surface>
  <NavLabel title="Dashboard" subtitle="Open Dashboard" />
</Button>
```

---

## Migration Guide

When migrating legacy pages:

1. Replace hardcoded `bg-[#020617]` → `bg-midnight`
2. Replace glass card recipes → `<Surface variant="..." radius="..." padding="...">`
3. Replace raw buttons → `<Button variant="..." size="...">`
4. Replace raw inputs → `<Input />`
5. Replace label text → `<Label />`
6. Replace hero headings → `<Heading level="..." />`
7. Replace metric displays → `<Metric size="..." />`
8. Replace status badges → `<Badge variant="..." />`
9. Replace atmospheric blurs → `<AtmosphericOrb />`
10. Remove all arbitrary values (`rounded-[36px]`, `blur-[160px]`, etc.)

---

## Accessibility Notes

- All interactive primitives support keyboard focus with visible focus rings
- `IconButton` requires `title` or `aria-label` for screen readers
- `AtmosphericOrb` uses `aria-hidden="true"` (decorative)
- `Spinner` includes `role="status"` and `aria-label`
- `LoadingState` provides visible loading feedback
- Color contrast meets WCAG AA for text on dark surfaces
