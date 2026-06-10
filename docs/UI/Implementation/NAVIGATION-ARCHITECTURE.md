# Navigation Architecture

## Purpose

Defines the unified navigation hierarchy, workspace flow, transition systems, responsive behavior, and operational movement philosophy for Northside Intelligence.

**Source:** `ai-dashboard/lib/navigation/` + `ai-dashboard/components/navigation/`

---

## Design Intent

Navigation should feel like **executive operational infrastructure** — minimal by default, expandable when needed, never competing with the active workflow.

Aligned with:
- `OPERATIONAL-HIERARCHY.md` — workspace immersion over permanent nav visibility
- `FOCUS-SYSTEM.md` — one thing at a time; scanning vs focused states
- `INTERACTION-PHILOSOPHY.md` — mechanical, premium, restrained motion

---

## Navigation Hierarchy

### Tier 1 — Primary Workspaces

Executive operational destinations. Highest visibility in all nav systems.

| Route | Name | Role |
|-------|------|------|
| `/dashboard` | Dashboard | Executive overview (scanning state) |
| `/dashboard/leads` | Leads | Lead intelligence (scanning state) |
| `/dashboard/brain` | Brain | Deep configuration (focused state) |
| `/dashboard/tools` | Tools | Tool hub (scanning state) |

### Tier 2 — Tool Subsystems

Nested under Tools. Accessible via GlobalNav command center and contextual back navigation.

| Route | Name | Parent |
|-------|------|--------|
| `/dashboard/tools/chatbot` | Website Chatbot | Tools |
| `/dashboard/tools/review-responder` | Review Responder | Tools |

### Tier 2 — System Configuration

| Route | Name | Role |
|-------|------|------|
| `/dashboard/settings` | Settings | Account/system config |

### Tier 3 — Deep Workspaces

Focused sub-workspaces with upward navigation only (no sidebar).

| Route | Name | Parent |
|-------|------|--------|
| `/dashboard/personality` | AI Voice Training | Brain |
| `/dashboard/setup` | Business Setup | Dashboard |

---

## Navigation Systems

### 1. Sidebar (Dashboard Only)

**Scope:** `/dashboard` exclusively  
**Desktop:** `md+` visible  
**Mobile:** Hidden — MobileNav handles primary access

| Behavior | Detail |
|----------|--------|
| Collapse | Icon-only mode (72px) with tooltips |
| Persist | `localStorage` key `ms-sidebar-collapsed` |
| Active state | Route-aware via `isRouteActive()` |
| Motion | `transition-nav` (300ms operational easing) |

**Purpose:** Persistent executive overview navigation without leaving the dashboard scanning context.

### 2. GlobalNav (Command Center)

**Scope:** All authenticated routes except login/extension flows  
**Trigger:** Fixed compass icon, top-right  
**Panel:** Expandable overlay with backdrop

| Behavior | Detail |
|----------|--------|
| Default | Single icon button — minimal footprint |
| Expanded | Full command panel with 3 sections: Workspaces, Tools, System |
| Backdrop | Dimmed + subtle blur — preserves orientation while focusing nav |
| Close | Escape key, backdrop click, or navigation |
| Motion | `transition-nav-panel` (500ms enter), scale 0.98→1 |
| Scroll lock | Body scroll disabled when open |

**Purpose:** Rapid ecosystem traversal without permanent nav visibility.

### 3. MobileNav (Bottom Bar)

**Scope:** `md` breakpoint and below  
**Items:** Dashboard, Leads, Brain, Tools + More (opens GlobalNav)

| Behavior | Detail |
|----------|--------|
| Position | Fixed bottom with safe-area inset |
| Touch target | 44px minimum (`--size-touch-target`) |
| Press feedback | `active:scale-[0.95]` with `transition-touch` |
| Active state | Accent highlight on current workspace |
| Offset | `pb-[calc(var(--height-mobile-nav)+env(safe-area-inset-bottom))]` |

**Purpose:** Premium native-feeling operational quick access.

### 3b. GlobalNav Mobile (Bottom Sheet)

On `< md`, GlobalNav opens as a **bottom sheet** (85vh max) instead of top-right panel:
- Thumb-reachable command navigation
- Drag handle affordance
- Safe-area bottom padding
- `mobile-drawer-enter` slide animation

### 3c. MobileQuickActions (Dashboard)

**Scope:** `md:hidden` on dashboard  
**Items:** Leads, Brain, Tools, Settings horizontal scroll strip

**Purpose:** Replaces sidebar shortcuts when sidebar is hidden on mobile.

### 4. NavBackButton (Contextual)

**Scope:** Sub-workspaces (Leads, Brain, Tools, tool pages, Settings, Personality)

| Behavior | Detail |
|----------|--------|
| Target | Resolved from `NAV_PARENT_MAP` or path hierarchy |
| Style | Muted text, accent on hover — Tier 3, unobtrusive |
| Motion | `transition-operational` (300ms) |

**Purpose:** Upward workspace movement without permanent sidebar on focused pages.

---

## Page Relationships

```
Dashboard (scanning + sidebar)
├── Leads (focused + back)
├── Brain (focused + back)
│   └── Personality (deep focus + back)
├── Tools (scanning + back)
│   ├── Chatbot (focused + back)
│   └── Review Responder (focused + back)
├── Settings (config + back)
└── Setup (onboarding + back)

GlobalNav ──────────────► All routes (from any page)
MobileNav ──────────────► Primary 4 + More
Sidebar ────────────────► Dashboard only (desktop)
```

---

## Workspace Transitions

### Operational Movement Philosophy

Movement should feel **mechanical and decisive** — like switching stations on executive equipment.

| Transition Type | Mechanism | Duration |
|-----------------|-----------|----------|
| Workspace switch | Next.js client navigation | Instant route change |
| Command nav open | Backdrop fade + panel scale | 500ms enter |
| Command nav close | Panel fade + backdrop | 200ms fast |
| Sidebar collapse | Width + content margin | 300ms operational |
| Back navigation | Link transition | Standard Next.js |
| Mobile tab switch | Bottom bar highlight | 300ms operational |

### Transition Rules

1. **Never animate page content** on nav open/close — only nav surfaces move
2. **Backdrop** always accompanies GlobalNav — maintains spatial orientation
3. **Sidebar** never fully disappears on desktop — collapses to icons instead of hide/show
4. **No bouncy or playful easing** — operational cubic-bezier only
5. **Escape key** always closes GlobalNav — keyboard operational efficiency

---

## Responsive Behavior

| Breakpoint | Sidebar | GlobalNav | MobileNav | Back Button |
|------------|---------|-----------|-----------|-------------|
| `< md` (mobile) | Hidden | Compass trigger | Bottom bar | Visible on subpages |
| `≥ md` (desktop) | Visible on `/dashboard` | Compass trigger | Hidden | Visible on subpages |

### Mobile Dashboard Flow

On mobile at `/dashboard`:
1. No sidebar — full-width executive overview
2. Bottom bar provides primary workspace access
3. Compass/More opens command center for Tools, Settings, deep routes

### Desktop Dashboard Flow

On desktop at `/dashboard`:
1. Sidebar provides persistent navigation
2. Compass available for rapid cross-ecosystem jumps (especially Tools subsection)
3. Sidebar collapsible to icon-only for maximum content immersion

### Sub-Workspace Flow (All Breakpoints)

1. No sidebar — workspace immersion preserved
2. NavBackButton provides contextual upward movement
3. GlobalNav always available for lateral jumps
4. MobileNav provides primary workspace switching

---

## Active State Logic

```typescript
// Exact match for /dashboard
route === "/dashboard" → pathname === "/dashboard"

// Prefix match for nested routes
route === "/dashboard/tools" → pathname.startsWith("/dashboard/tools")

// Longest match wins (resolveActiveRoute)
/dashboard/tools/chatbot → active route: /dashboard/tools/chatbot
```

---

## Hidden Navigation Routes

Navigation hidden on immersion-critical auth/extension flows:

- `/login`
- `/extension-login`
- `/extension-connected`
- `/dashboard/extension-connect`
- `/dashboard/extension-connected`

---

## Accessibility

| Feature | Implementation |
|---------|----------------|
| Keyboard | Escape closes GlobalNav |
| Focus | `aria-expanded`, `aria-haspopup`, `aria-current="page"` |
| Screen readers | `aria-label` on icon buttons, `role="dialog"` on command panel |
| Scroll lock | Body overflow hidden when command nav open |
| Collapsed sidebar | `title` attribute on nav items for tooltips |

---

## File Structure

```
lib/navigation/
  config.ts          — Route definitions, hierarchy, helpers
  types.ts           — Shared types, storage keys
  useNavigation.ts   — Active route + sidebar state hooks
  index.ts           — Barrel export

components/navigation/
  NavItem.tsx        — Unified nav item with active states
  NavSection.tsx     — Grouped section with label
  NavBrand.tsx       — Brand mark
  NavBackButton.tsx  — Contextual back navigation
  Sidebar.tsx        — Dashboard-only sidebar
  GlobalNav.tsx      — Command center overlay
  MobileNav.tsx      — Mobile bottom bar
  NavigationShell.tsx — Root orchestrator
  index.ts           — Barrel export
```

---

## Extension Guidelines

1. Add new routes to `lib/navigation/config.ts` — never hardcode in components
2. Primary workspaces → `PRIMARY_NAV`
3. Tool subsystems → `TOOL_NAV`
4. System routes → `SYSTEM_NAV`
5. Add parent mapping in `NAV_PARENT_MAP` for back navigation
6. Do not add sidebar to sub-workspaces — preserve focus immersion
