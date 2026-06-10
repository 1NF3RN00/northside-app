# Form Architecture

## Purpose

Defines the unified operational form system — input primitives, dropdown selectors, settings architecture, command systems, interaction behavior, accessibility rules, and operational hierarchy.

**Related:** `SPRINT-05-FORMS.md`, `OPERATIONAL-HIERARCHY.md`, `FOUNDATION-ARCHITECTURE.md`

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     PHILOSOPHY LAYER                         │
│  Operational clarity · Workflow immersion · Restraint      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      TOKEN LAYER                             │
│  styles/tokens.css → form spacing, heights, z-index         │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   FIELD VARIANT LAYER                        │
│  lib/forms/fieldVariants.ts → shared CVA for all controls   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   INPUT PRIMITIVE LAYER                      │
│  Input · Textarea · NumberInput · SearchInput · Dropdown    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   COMPOSITION LAYER                          │
│  FormField · FormGroup · FormSection · SettingsLayout       │
│  StepWizard · FileUpload · InlineEdit · CommandPalette      │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      PAGE LAYER                              │
│  setup · personality · settings · login · leads · brain     │
└─────────────────────────────────────────────────────────────┘
```

---

## Input System

### Primitives

| Component | Location | Purpose |
|-----------|----------|---------|
| `Input` | `components/ui/Input.tsx` | Single-line text, email, password |
| `Textarea` | `components/ui/Textarea.tsx` | Multi-line operational content |
| `NumberInput` | `components/ui/NumberInput.tsx` | Numeric entry without spin buttons |
| `SearchInput` | `components/ui/SearchInput.tsx` | Search with icon + clear action |
| `InlineEdit` | `components/forms/InlineEdit.tsx` | Click-to-edit in context |

### Variants

| Variant | Materiality | Use Case |
|---------|-------------|----------|
| `default` | Dark overlay, glass border | Standard forms |
| `operational` | Glass soft + blur + hover accent | Primary workflow inputs |
| `ghost` | Transparent, subtle hover | Embedded/search contexts |
| `inset` | Recessed darker surface | Read-only, display fields |

### Sizes

| Size | Padding | Use Case |
|------|---------|----------|
| `sm` | px-4 py-3 | Compact selectors, inline edit |
| `md` | px-5 py-5 | Default operational fields |
| `lg` | px-6 py-5 | Hero/auth emphasis |

### States

| State | Visual | Use Case |
|-------|--------|----------|
| `default` | Standard border | Normal operation |
| `error` | Destructive border + ring | Validation failure |
| `success` | Success border + ring | Confirmed input |

### Shared Styling

All input surfaces derive from `fieldVariants` CVA in `lib/forms/fieldVariants.ts`. Never duplicate input styling inline.

---

## Dropdown System

### Custom Dropdown (`components/ui/Dropdown.tsx`)

Fully custom selector replacing native `<select>`. **Native select menus are prohibited** for new code.

| Feature | Behavior |
|---------|----------|
| Trigger | Button combobox styled via fieldVariants |
| Panel | Glass overlay with backdrop blur, shadow-panel |
| Selection | Check icon on active option |
| Search | Optional `searchable` prop filters options |
| Keyboard | ↑↓ navigate, Enter select, Escape close, Tab dismiss |
| Mouse | Click outside closes, hover highlights |

### Select Wrapper (Deprecated)

`Select.tsx` wraps `Dropdown` and parses `<option>` children for backward compatibility. Migrate to `Dropdown` with `options` array.

### Usage

```tsx
<Dropdown
  options={[
    { value: "newest", label: "Newest" },
    { value: "oldest", label: "Oldest" },
  ]}
  value={sortBy}
  onValueChange={setSortBy}
  searchable
/>
```

---

## Settings Architecture

### Hierarchy Model

Settings follow **OPERATIONAL-HIERARCHY.md** tiers:

| Tier | Component | Visual Weight |
|------|-----------|---------------|
| Tier 1 — Primary | `FormSection tier="primary"` | Strongest heading, dominant fields |
| Tier 2 — Supporting | `FormSection tier="secondary"` | Visible context, quieter |
| Tier 3 — Passive | `FormSection tier="passive"` | Metadata, future panels |

### Layout Components

| Component | Purpose |
|-----------|---------|
| `SettingsLayout` | Sidebar nav + content area grid |
| `SettingsPanel` | Structured surface wrapper per section |
| `FormSection` | Titled group with label, description, tier |
| `FormField` | Label + control + hint/error |
| `FormGroup` | Stack, grid, or inline field grouping |

### Settings Navigation

`SettingsLayout` renders a sticky sidebar (`--width-settings-sidebar`) with section buttons. Active section uses accent surface. Content area renders the matching `SettingsPanel`.

---

## Multi-Step System

### Components

| Component | Purpose |
|-----------|---------|
| `StepIndicator` | Visual progression with complete/current/upcoming states |
| `StepWizard` | Container with step content + Previous/Continue/Complete |

### Interaction

- Step content animates via `form-step-enter` utility (opacity + translateY)
- Previous disabled on first step
- Last step shows complete action button
- Steps defined as `{ id, label, description }[]`

### Usage

Setup page uses 3-step flow: Connect Business → Business Details → Initialize.

---

## Command System

### CommandPalette (`components/forms/CommandPalette.tsx`)

Universal search overlay for rapid workspace navigation and quick actions.

| Feature | Behavior |
|---------|----------|
| Trigger | ⌘K / Ctrl+K global shortcut |
| Search | Filters workspaces, tools, system routes, quick actions |
| Keyboard | ↑↓ navigate, Enter execute, Esc close |
| Groups | Results grouped by section (Workspaces, Tools, System, Quick Actions) |
| Visual | Elevated surface, SearchInput, keyboard hint footer |

### Command Registry (`lib/forms/commandRegistry.ts`)

Single source of truth for command items. Built from `COMMAND_NAV_SECTIONS` plus quick actions (refresh, return to dashboard).

### Integration

`NavigationShell` mounts `CommandPalette` alongside `GlobalNav`. Command nav (compass) handles spatial navigation; command palette handles search-first navigation.

---

## File Upload System

### FileUpload (`components/forms/FileUpload.tsx`)

| Feature | Behavior |
|---------|----------|
| Drag-and-drop | Dashed border zone with accent highlight on drag |
| Click to browse | Hidden native input with sr-only |
| File list | Operational rows with size, ready status, remove action |
| Styling | Token-aligned, no emoji, no native file picker UI |

---

## Interaction Behavior

### Focus

- All controls: `focus-visible:border-accent-focus` + ring
- Global `:focus-visible` outline in globals.css as fallback
- Dropdown opens focus trap within panel when searchable

### Motion

| Utility | Duration | Use Case |
|---------|----------|----------|
| `transition-operational` | 300ms | Input hover, border changes |
| `transition-fast` | 200ms | Dropdown items, clear button |
| `form-step-enter` | 300ms | Step wizard content transition |
| `nav-enter` | 500ms | Command palette open |

### Hover

- Operational inputs: subtle accent border on hover
- Dropdown options: accent surface background
- InlineEdit: pencil icon reveals on hover

---

## Accessibility Behavior

| Requirement | Implementation |
|-------------|----------------|
| Labels | `FormField` renders `<label htmlFor>` linked to control id |
| Required fields | Visual asterisk + semantic indication |
| Errors | `role="alert"` on error text |
| Combobox | `role="combobox"`, `aria-expanded`, `aria-controls` on Dropdown |
| Listbox | `role="listbox"`, `role="option"`, `aria-selected` |
| Dialog | CommandPalette uses `role="dialog"`, `aria-modal="true"` |
| Keyboard | Full arrow/enter/escape support on Dropdown and CommandPalette |
| Screen reader | Hidden labels where visual label exists (`sr-only`) |
| File upload | Native input sr-only, button trigger accessible |

---

## Operational Hierarchy in Forms

### FormField Tiers

| Tier | When to Use |
|------|-------------|
| `primary` | Active workflow fields requiring immediate attention |
| `secondary` | Supporting configuration |
| `passive` | Optional, metadata, future fields |

### Page Patterns

| Page | Pattern |
|------|---------|
| Setup | StepWizard (Tier 1 focus per step) |
| Settings | SettingsLayout with tiered sections |
| Personality | FormSection + FileUpload (Tier 1 upload, Tier 2 stats) |
| Login | FormField + operational inputs |
| Brain | Textarea in AIPanel (future: FormField wrap) |

---

## Token Reference

| Token | Value | Purpose |
|-------|-------|---------|
| `--spacing-form-gap` | 1.25rem | Field group spacing |
| `--spacing-form-gap-lg` | 1.5rem | Section spacing |
| `--spacing-form-section` | 2rem | Major section breaks |
| `--spacing-form-field` | 0.75rem | Label-to-input gap |
| `--height-input-md` | 3.25rem | Standard input height |
| `--height-dropdown-max` | 16rem | Dropdown scroll area |
| `--z-command-palette` | 115 | Command overlay layer |
| `--width-settings-sidebar` | 14rem | Settings nav width |
| `--width-command-palette` | 36rem | Command palette width |

---

## Extension Guidelines

### Adding a New Input Variant

1. Add variant to `fieldVariants` CVA in `lib/forms/fieldVariants.ts`
2. Document in this file
3. Never add inline input styling on pages

### Adding a New Settings Section

1. Add nav item to page's settings nav array
2. Render `SettingsPanel` + `FormSection` for content
3. Assign appropriate tier

### Adding a Command

1. Add to `buildCommandItems()` in `commandRegistry.ts`
2. Include `keywords` for search matching
3. Use `route` for navigation or `action` for operations

### Deprecation

- **Native `<select>`** — use `Dropdown`
- **Raw `<input>` / `<textarea>` on pages** — use primitives + FormField
- **Inline form styling** — use fieldVariants tokens

---

## Import Paths

```tsx
// Primitives
import { Input, Textarea, Dropdown, SearchInput, NumberInput } from "@/components/ui";

// Composition
import {
  FormField,
  FormGroup,
  FormSection,
  SettingsLayout,
  SettingsPanel,
  StepWizard,
  FileUpload,
  InlineEdit,
  CommandPalette,
} from "@/components/forms";
```

---

## Final Goal

Forms feel like **executive operational control surfaces** — engineered, precise, smooth, and intentionally hierarchical.
