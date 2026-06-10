# Mobile Architecture

## Purpose

Defines the mobile and PWA ecosystem — responsive hierarchy, touch interaction, navigation behavior, quick actions, and operational mobile patterns.

**Source:** `components/mobile/` + `lib/mobile/`

---

## Design Intent

Mobile should feel like **a premium operational command companion** — not a simplified afterthought.

Users should feel: **"This person runs serious infrastructure."**

Aligned with:
- `OPERATIONAL-HIERARCHY.md` — monitoring + rapid actions on mobile
- `INTERACTION-PHILOSOPHY.md` — weighty, tactile, mechanical touch
- `NAVIGATION-ARCHITECTURE.md` — mobile nav + command center
- `GLOBAL-UI-REDESIGN-PROMPT.md` — executive infrastructure on all surfaces

---

## Mobile Philosophy

| Desktop | Mobile |
|---------|--------|
| Full operational environment | Monitoring + rapid control |
| Persistent sidebar | Bottom nav + quick actions |
| Power-user density | Scannable hierarchy, touch-first |
| Side panels | Full-screen drawers |

Mobile prioritizes:
1. Operational visibility
2. Rapid actions
3. Workflow monitoring
4. Quick workspace switching

NOT:
- Oversized childish UI
- Generic mobile patterns
- Simplified/feature-stripped experience

---

## Responsive Hierarchy

### Tier 1 — Primary Mobile Focus

Highest contrast, largest touch targets, immediate operational value.

| Element | Mobile Behavior |
|---------|-----------------|
| ExecutiveHero | Scales `text-3xl → text-hero` |
| Primary KPIs | Single column stack |
| MobileQuickActions | Horizontal scroll strip (dashboard) |
| MobileNav | Fixed bottom, 44px targets |

### Tier 2 — Supporting Context

| Element | Mobile Behavior |
|---------|-----------------|
| Analytics charts | Full-width stack |
| Workflow cards | Single column |
| Filter bars | Horizontal segmented control |
| Page headers | Compact label + title |

### Tier 3 — Detail Surfaces

| Element | Mobile Behavior |
|---------|-----------------|
| Lead/review detail | Full-screen MobileDrawer |
| Command nav sections | Scrollable bottom sheet |
| Transcript content | Scrollable inset with max-height |

---

## Breakpoint System

Uses Tailwind defaults aligned with navigation architecture:

| Breakpoint | Width | Behavior |
|------------|-------|----------|
| Default | `< 640px` | Mobile-first single column |
| `sm` | ≥ 640px | 2-col metrics possible |
| `md` | ≥ 768px | Sidebar visible on dashboard, MobileNav hidden |
| `lg` | ≥ 1024px | Multi-column panels |
| `xl` | ≥ 1280px | Full desktop density |

---

## Navigation Systems

### MobileNav (Bottom Bar)

**Scope:** `< md` breakpoint  
**Items:** Dashboard, Leads, Brain, Tools + More

| Property | Value |
|----------|-------|
| Position | Fixed bottom + safe-area-inset-bottom |
| Touch target | `--size-touch-target` (44px) |
| Press feedback | `active:scale-[0.95]` |
| Active state | Accent surface + border |
| Offset | `pb-[calc(var(--height-mobile-nav)+env(safe-area-inset-bottom))]` |

### GlobalNav (Mobile Bottom Sheet)

**Mobile behavior:** Full-width bottom sheet (85vh max)  
**Desktop behavior:** Top-right command panel (unchanged)

| Mobile Enhancement | Detail |
|--------------------|--------|
| Bottom anchor | Thumb-reachable |
| Drag handle | Visual affordance |
| Safe area padding | `env(safe-area-inset-bottom)` |
| Enter animation | `mobile-drawer-enter` slide up |
| Touch targets | `min-h-touch` on all nav items |

### MobileQuickActions

**Scope:** Dashboard mobile (`md:hidden`)  
**Actions:** Leads, Brain, Tools, Settings

Horizontal scroll strip replacing sidebar shortcuts on mobile dashboard.

---

## Touch Interaction System

### Touch Target Standard

Minimum **44px** (`--size-touch-target: 2.75rem`) for all interactive elements.

### Touch Feedback

| Utility | Behavior |
|---------|----------|
| `touch-manipulation` | Removes 300ms delay |
| `transition-touch` | 150ms transform + opacity |
| `active:scale-[0.98]` | Press compression |
| `active:opacity-90` | Tactile dim on press |

### Rules

1. Never rely on hover-only affordances on mobile
2. No `hover:scale-105` or playful bounce
3. Press feedback must complete in ≤150ms
4. Avoid nested interactive elements (button in button)
5. Keyboard accessible: Enter/Space on card selectors

---

## Mobile Components

| Component | Purpose |
|-----------|---------|
| `MobileWorkspaceLayout` | Standard page scaffold + safe areas |
| `MobilePageHeader` | Responsive label + title (3xl → hero) |
| `MobileFilterBar` | Segmented touch filter control |
| `MobileQuickActions` | Dashboard operational shortcut strip |
| `MobileDrawer` | Full-screen mobile / side panel desktop |
| `TouchSurface` | Tactile press wrapper |

---

## Operational Quick Actions

Defined in `lib/mobile/quickActions.ts`:

```typescript
DASHBOARD_QUICK_ACTIONS = [
  Leads, Brain, Tools, Settings
]
```

**Purpose:** Preserve dashboard operational control when sidebar is hidden on mobile.

---

## PWA Behavior

### Manifest (`public/manifest.webmanifest`)

| Property | Value |
|----------|-------|
| `name` | Northside Intelligence |
| `display` | standalone |
| `start_url` | /dashboard |
| `theme_color` | #020617 |
| `background_color` | #020617 |
| `orientation` | portrait-primary |

### Layout Metadata (`app/layout.tsx`)

| Setting | Purpose |
|---------|---------|
| `viewport.themeColor` | Browser chrome matches midnight |
| `viewportFit: cover` | Edge-to-edge on notched devices |
| `appleWebApp.capable` | iOS standalone mode |
| `manifest` link | Install prompt support |
| `icons` | SVG operational mark |

### Visual Identity

PWA communicates **serious executive infrastructure**:
- Midnight background
- Electric blue accent icon
- No playful branding
- Standalone app feel

---

## Layout Rules

### Page Composition (Mobile)

```
MobileWorkspaceLayout
├── NavBackButton (sub-workspaces)
├── MobilePageHeader
├── MobileFilterBar (optional)
├── AnalyticsSection / KPIs
├── Content grid (1 col)
└── MobileDrawer (detail surfaces)
```

### Spacing Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--spacing-mobile-gap` | 1rem | Mobile grid gaps |
| `--spacing-mobile-section` | 1.5rem | Section rhythm |
| `--height-mobile-nav` | 4.5rem | Bottom nav height |
| `--size-touch-target` | 2.75rem | Minimum touch size |
| `--duration-touch` | 150ms | Press feedback timing |

---

## Motion Behavior

| Element | Motion | Token |
|---------|--------|-------|
| MobileDrawer enter | Slide up from bottom | `mobile-drawer-enter` |
| GlobalNav mobile | Bottom sheet slide | `mobile-drawer-enter` |
| GlobalNav desktop | Scale + fade | `nav-enter` |
| Nav item press | Scale 0.99 | `transition-touch` |
| MobileNav tab press | Scale 0.95 | `transition-touch` |
| Drawer backdrop | Fade in | `mobile-drawer-backdrop` |

Motion is **restrained and mechanical** — no bouncy springs.

---

## Domain Migrations

### Leads Page

| Before | After |
|--------|-------|
| 1,100+ lines inline styling | ~150 lines composed components |
| Side drawer only | `MobileDrawer` full-screen mobile |
| Startup pill filters | `MobileFilterBar` |
| Inline lead cards | `LeadCard` operational variant |
| Broken HTML wrapper | `MobileWorkspaceLayout` |

### Dashboard

| Before | After |
|--------|-------|
| No mobile shortcuts | `MobileQuickActions` strip |
| Sidebar-only control | Bottom nav + quick actions |

---

## File Structure

```
lib/mobile/
  types.ts
  quickActions.ts
  index.ts

components/mobile/
  TouchSurface.tsx
  MobileWorkspaceLayout.tsx
  MobilePageHeader.tsx
  MobileFilterBar.tsx
  MobileQuickActions.tsx
  MobileDrawer.tsx
  index.ts

components/leads/
  LeadCard.tsx
  LeadDetailDrawer.tsx
  LeadsAnalyticsHeader.tsx

public/
  manifest.webmanifest
  icon.svg
```

---

## Extension Guidelines

1. Use `MobileWorkspaceLayout` for new operational pages
2. Detail panels → `MobileDrawer` (never desktop-only side panels)
3. Filters → `MobileFilterBar` (never startup pill buttons)
4. Touch targets ≥ 44px always
5. Add quick actions to `lib/mobile/quickActions.ts` when new primary workspaces emerge
6. Test with safe-area-inset on notched devices

### Anti-Patterns

- ❌ Desktop-only drawers
- ❌ `hover:scale-105` on mobile
- ❌ Fixed `pb-24` without safe-area
- ❌ `text-6xl` heroes on mobile
- ❌ Raw hex backgrounds
- ❌ Nested button elements
