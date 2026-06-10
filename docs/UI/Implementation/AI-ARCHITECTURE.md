# AI Architecture

## Purpose

Defines embedded executive operational intelligence — interaction systems, workflow integration, reasoning visibility, brain infrastructure, and hierarchy behavior.

**Related:** `SPRINT-06-AI-SYSTEM.md`, `PROJECT-ANTIOBJECTIVES.md`, `OPERATIONAL-HIERARCHY.md`

---

## Core Philosophy

AI is **infrastructure**, not identity.

The platform sells solutions, operational capability, and business infrastructure — NOT AI hype.

The user must feel: **"I control the system."**

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     PHILOSOPHY LAYER                         │
│  Restrained · Embedded · Operational · Tool-like           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      TOKEN LAYER                             │
│  --spacing-ai-* · --height-ai-chat · card ai variant        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   AI PRIMITIVE LAYER                         │
│  components/ai/* — chat, reasoning, actions, brain, status  │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   SURFACE LAYER                              │
│  AIPanel (cards) — restrained intelligence containers       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   WORKFLOW LAYER                             │
│  brain · chatbot · review-responder · personality · tools   │
└─────────────────────────────────────────────────────────────┘
```

---

## AI Visibility Rules

### What AI Should Show

| Visible | Hidden |
|---------|--------|
| Operational status (online/offline) | Chain-of-thought reasoning |
| Analysis summary (1 line) | Streaming token theatrics |
| Classification signals (sentiment, urgency) | "Thinking..." animations |
| Suggested responses | Mascot avatars |
| Memory completeness | AI buzzword headers |
| Connected system map | Rainbow gradient panels |

### Hierarchy Tiers for AI

| Tier | AI Elements | Visual Weight |
|------|-------------|---------------|
| Tier 1 | Active workflow data (leads, responses, memory fields) | Dominant |
| Tier 2 | Analysis panels, status indicators, controls | Supporting |
| Tier 3 | System metadata, connection status, timestamps | Passive |

AI components default to **Tier 2** — never Tier 1 unless the active task is AI configuration.

---

## Component Reference

### AIStatusIndicator

Quiet operational state badge.

| Status | Use Case |
|--------|----------|
| `operational` | Tool online, memory active |
| `processing` | Analysis in progress |
| `offline` | Tool disabled |
| `degraded` | Partial connectivity (e.g., tone not synced) |

### AIReasoningPanel

Collapsible analysis visibility.

- **Summary:** One-line operational intelligence statement
- **Signals:** Key-value pairs (sentiment, urgency, risk)
- **Default:** Collapsed unless escalation detected
- **Never:** Full chain-of-thought, step-by-step model reasoning

### AIActionBar

Embedded toolbar for workflow actions.

- Copy, apply, regenerate — contextual to active content
- Uses standard Button variants
- Integrated at bottom of content panels, not floating

### AIChatSurface

Professional conversation interface.

- User messages: accent surface, right-aligned
- Assistant messages: glass subtle, left-aligned
- System messages: centered, caption tier
- Streaming: restrained dot pulse (3 dots), no typewriter theatrics
- Input: inset Textarea + send button

### EmbeddedAIControls

Infrastructure-style toggles for tool configuration.

- Replaces raw colored toggle buttons
- Structured card layout with switch controls
- Used on chatbot and review-responder settings

### BrainOverview

Intelligence core header.

- Memory coverage percentage (weighted by field tier)
- Connected systems count
- Last updated timestamp
- Operational status indicator
- Label: "Operational Memory" (not "AI Intelligence Core")

### BrainMemoryField

Individual memory segment with completeness indicator.

- FormField integration
- Configured/Empty status per field
- Tier assignment (primary/secondary/passive)
- Icon + operational Textarea

### BrainSystemsMap

Connected tool integration visibility.

- Lists tools consuming brain memory
- Status: active, configured, pending
- Links to tool workspaces

### WorkflowPipeline

Restrained process visualization.

- Numbered steps in inset cards
- No glow, no sparkles, no oversized icons
- Used for chatbot lead pipeline

---

## Brain System Architecture

### Memory Model

| Field | Tier | Weight | Purpose |
|-------|------|--------|---------|
| Services | Primary | 3 | Core business offerings |
| Service Area | Primary | 3 | Geographic coverage |
| Offers | Secondary | 2 | Current promotions |
| Brand Tone | Secondary | 2 | Communication style |
| FAQs | Passive | 1 | Knowledge base notes |

**Completeness** = weighted sum of filled fields / max weight × 100

### Section Navigation

Brain page uses SettingsLayout pattern:

| Section | Content |
|---------|---------|
| Memory | Memory fields in AIPanel grid |
| Systems | BrainSystemsMap integration view |

### Connected Systems

| System | Route | Memory Dependency |
|--------|-------|-------------------|
| Website Chatbot | `/dashboard/tools/chatbot` | Services, area, tone |
| Review Responder | `/dashboard/tools/review-responder` | Tone, FAQs |
| Voice Profile | `/dashboard/personality` | Tone inheritance |
| Lead Intelligence | `/dashboard/leads` | Conversation data |

---

## Workflow Integration

### Chatbot Tool

```
ExecutiveCard (tool header + status)
  → AlertPanel (tone sync warning)
  → CardGrid metrics
  → EmbeddedAIControls + AIChatSurface (side by side)
  → AIReasoningPanel (pipeline summary)
  → WorkflowPipeline (lead capture flow)
  → Navigation to Brain + Leads
```

### Review Responder

```
ReviewDetailPanel
  → AlertPanel (escalations)
  → AIReasoningPanel (classification)
  → Source review
  → ResponseTabs + AIActionBar
  → Metrics grid
```

### Brain

```
BrainOverview (coverage + systems)
  → SettingsLayout (Memory | Systems)
  → AIPanel grid with BrainMemoryField
  → Save/Reset/Voice profile actions
```

---

## Interaction Rules

### Chat

- Enter sends, Shift+Enter newline
- Auto-scroll to latest message
- Disabled state for read-only previews
- No avatars, no bot mascots

### Reasoning

- Click header to expand/collapse signals
- Auto-expand on critical/high-risk states
- Signals use capitalize, not shouting uppercase

### Actions

- Actions appear after content, not before
- Primary action is workflow-specific (copy, save)
- No "Regenerate with AI" hype buttons unless functional

### Controls

- Toggle switches use accent/graphite (not red/green)
- State changes are immediate (local state)
- Labels describe operational behavior, not AI magic

---

## Accessibility

| Component | Behavior |
|-----------|----------|
| AIChatSurface | `role="log"`, `aria-live="polite"` |
| AIReasoningPanel | `aria-expanded` on toggle |
| EmbeddedAIControls | `role="switch"`, `aria-checked` |
| AIActionBar | `role="toolbar"`, `aria-label` |
| BrainSystemsMap | Standard link navigation |

---

## Anti-Pattern Reference

| Never | Instead |
|-------|---------|
| "AI Lead Engine" | "Website Chatbot" |
| "AI Voice Training" | "Voice Training" / "Voice Profile" |
| "AI Operating System" | "Operating System" |
| Sparkles icons | Operational icons (Bot, Brain, Activity) |
| Glow orbs on tool pages | ExecutiveCard with restrained accent |
| text-6xl metrics | CardMetric with token scale |
| "AI-generated response" | "Suggested response" |
| "AI analysis detected" | "Analysis detected" |
| Chain-of-thought panels | AIReasoningPanel summary + signals |

---

## Token Reference

| Token | Value | Purpose |
|-------|-------|---------|
| `--spacing-ai-gap` | 1.25rem | AI component spacing |
| `--spacing-ai-section` | 2rem | Section breaks |
| `--height-ai-chat` | 24rem | Chat scroll area max height |

Card `ai` variant: restrained accent gradient, not rainbow.

---

## Import Paths

```tsx
import {
  AIStatusIndicator,
  AIReasoningPanel,
  AIActionBar,
  AIChatSurface,
  EmbeddedAIControls,
  BrainOverview,
  BrainMemoryField,
  BrainSystemsMap,
  WorkflowPipeline,
} from "@/components/ai";

import { AIPanel, AIInset } from "@/components/cards";
import { computeMemoryCompleteness } from "@/lib/ai/brainUtils";
```

---

## Extension Guidelines

1. New AI tools should use EmbeddedAIControls + AIStatusIndicator + CardGrid metrics
2. Any analysis output should use AIReasoningPanel, not custom accordions
3. Conversation views should use AIChatSurface
4. Brain-connected tools should appear in BrainSystemsMap
5. Never add AI-prefixed titles unless the feature IS configuration of intelligence itself

---

## Final Goal

AI feels like **embedded executive operational intelligence** — capable, restrained, and always subordinate to the user's workflow.
