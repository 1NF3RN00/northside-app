# SPRINT-05 — Form System Audit

## Purpose

Pre-implementation audit of all input, form, configuration, and operational control systems prior to unified form architecture.

**Date:** 2026-05-24

---

## Executive Finding

The ecosystem had **foundational form primitives** (Input, Textarea, Select, SearchInput) from Sprint 01, but they were **thin wrappers** that did not eliminate native-feeling behavior. Native `<select>` elements, raw `<input>` tags, and page-specific form dialects persisted across 6+ surfaces.

Forms felt like **generic SaaS data entry** rather than **executive operational control surfaces**.

---

## Native-Feeling UI

| Location | Issue | Severity |
|----------|-------|----------|
| `Select.tsx` | Native `<select>` with `appearance-none` only — OS dropdown still renders | Critical |
| `setup/page.tsx` | Raw `<input>` with inline Tailwind (`rounded-2xl border-white/10`) | Critical |
| `personality/page.tsx` | Raw `<textarea>`, hidden native file input, zinc dialect buttons | Critical |
| `leads/page.tsx` | Native `<Select>` for sort control | High |
| `login/page.tsx` | Inputs without field hierarchy (label/hint/error) | Medium |
| `settings/page.tsx` | Static read-only surface, no settings architecture | Medium |
| `brain/page.tsx` | Textarea primitives without FormField hierarchy | Low |

---

## Inconsistent Inputs

| Dialect | Pattern | Locations |
|---------|---------|-----------|
| Foundation operational | `border-glass-border bg-overlay-dark px-5 py-5` | Input, Textarea, login |
| Setup cyan | `rounded-2xl border-white/10 bg-black/30 focus:border-cyan-400` | setup/page.tsx |
| Personality zinc | `rounded-3xl border-zinc-800 bg-black focus:border-blue-500` | personality/page.tsx |
| Native default | Browser `<select>` chrome | leads, Select primitive |

**4 independent input dialects** across the ecosystem.

---

## Weak Spacing

| Issue | Detail |
|-------|--------|
| No form gap tokens | Pages used arbitrary `space-y-4`, `space-y-5`, `space-y-6` |
| No field spacing rule | Labels detached from inputs with inconsistent margins |
| No section hierarchy | Settings and config lacked tiered grouping |
| Padding fragmentation | `p-5`, `p-6`, `p-10`, `p-12` without form-specific rules |

---

## Hierarchy Problems

| Problem | Effect |
|---------|--------|
| No FormField wrapper | Labels, hints, and errors inconsistent or absent |
| No settings architecture | Settings page was a single flat panel |
| No multi-step system | Setup was one long form without progression |
| No command search | Navigation existed but no universal search/actions |
| Flat form sections | All fields equal visual weight regardless of operational tier |

Violated **OPERATIONAL-HIERARCHY.md** Tier 1/2/3 distinction in configuration workflows.

---

## Poor Responsiveness

| Issue | Detail |
|-------|--------|
| Native select mobile UX | OS picker breaks immersion on mobile |
| Setup form single column only on mobile | Acceptable but no step progression |
| Personality upload zone | Fixed emoji/branding, no token alignment |
| No keyboard navigation on selectors | Tab-only, no arrow key support |

---

## Missing Systems

| Required System | Pre-Sprint State |
|-----------------|------------------|
| Custom dropdown | Native select styled only |
| Searchable dropdown | Not implemented |
| Settings layout | Flat single panel |
| Multi-step wizard | Not implemented |
| Command palette | GlobalNav only, no search |
| File upload surface | Native hidden input + custom label |
| Inline edit | Not implemented |
| FormField composition | Not implemented |

---

## Audit Conclusion

Required: unified field variant system, custom Dropdown replacing native select, FormField/FormGroup/FormSection composition, SettingsLayout architecture, StepWizard for guided flows, CommandPalette with ⌘K, FileUpload surface, and migration of setup, personality, settings, leads, and login pages.
