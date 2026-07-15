# ADR-003: Attachment Capability Gating

| Field | Value |
|---|---|
| **Status** | Accepted |
| **Date** | 2026-07-15 |
| **Deciders** | Sainur (Founder) |
| **Canonical reference** | [fitora_product_strategy.md — Stage 0A / Stage 3](file:///C:/Users/sainu/.gemini/antigravity-ide/brain/12d4b89c-f15a-4eb8-830e-2af8a6b26be2/artifacts/fitora_product_strategy.md) |

---

## Context

FITORA's Aura interface includes a multimodal composer with a "+" attachment button that expands to reveal actions like adding photos, analyzing outfits, and comparing looks. The original Stage 0 plan called for building the full "intent-aware attachment menu" UI — including categories like "Analyse my outfit", "Analyse my face colours", and "Compare two outfits" — even though the Photo Intelligence backend (Stage 3) would not be ready for months.

This creates a UX integrity problem: the interface promises capabilities that do not work.

## Problem

How should the attachment interface handle actions whose backing intelligence pipeline does not yet exist?

If unimplemented actions are exposed without restriction:
- Users tap a button that silently does nothing or produces an error
- Trust is damaged: the product appears broken or deceptive
- Support burden increases from confused users
- The product's perceived quality drops — especially for first-time users
- "Coming soon" fatigue sets in if too many features are disabled

## Why the Problem Exists

The original blueprint designed the attachment menu as a complete vision — all possible intents listed in the Stage 0 UI — without distinguishing between capabilities that have a working end-to-end pipeline and those that require future backend systems. The impressive animation (plus-to-close transition) was treated as the strategic element, rather than the working capability behind each button.

## Decision

**Only fully working attachment actions are enabled in the UI. Future actions are explicitly disabled, labelled with "Coming later", and cannot be triggered.**

### Stage 0 Attachment Menu

```
+ Add to Aura

Enabled:
  ✓ Add wardrobe item         (Stage 0B backend exists)
  ✓ Attach outfit photo       (upload + message association works)
  ✓ Attach inspiration image  (upload + message association works)

Disabled (visually present, clearly labelled, non-interactive):
  ○ Compare two outfits — Coming later
  ○ Analyse face colours — Coming later
  ○ Add video — Coming later
  ○ Use camera — Coming later
```

### Enabled Capability Requirements

Every enabled action must support the full end-to-end flow:

| Requirement | Detail |
|---|---|
| File selection | User can pick a file from device |
| Preview | User sees the selected file before sending |
| Removal before sending | User can remove the file and select a different one |
| File validation | Type, size, and format checks with clear error messages |
| Private upload | File goes to private Supabase storage bucket |
| EXIF removal | Location and device metadata stripped on upload |
| Attachment metadata | File is associated with the message and conversation |
| Message association | Aura's response references the attachment appropriately |
| Safe error handling | Upload failures produce user-visible, helpful error messages |
| Honest status | User sees upload progress and success/failure states |

### Disabled Capability Requirements

| Requirement | Detail |
|---|---|
| Visually distinct | Greyed out, lower contrast, or otherwise clearly non-interactive |
| Labelled | Text says "Coming later" or equivalent — not "Beta" or "Experimental" |
| Non-interactive | Tapping does nothing OR shows a brief explanatory tooltip — never silently fails |
| No loading state | Must not show spinners, progress bars, or processing indicators |

### Stage 3 Replacement Menu

When Photo Intelligence is ready, the full menu becomes:

```
+ Add to Aura

  Analyse my current outfit
  Compare two outfits
  Find my colour direction
  Add a wardrobe item
  Scan multiple wardrobe items
  Recreate this inspiration
  Check before I buy
```

Each action is enabled only when its end-to-end pipeline passes acceptance tests.

### Clarification: Animation Is Not Strategy

The plus-to-close animation (+ → ×) is a good UX detail. It provides satisfying interaction feedback and clear state communication. However, it is explicitly **not** a strategic moat or differentiator. It is a polished micro-interaction — valuable for perceived quality, but not a reason to prioritize the attachment system over decision-engine work.

## Alternatives Considered

### A. Show all future actions as enabled; display a "Coming soon" modal on tap

- **Why rejected:**
  - Creates frustration: user goes through the effort of tapping, expects functionality, gets a wall
  - Each failed interaction reduces trust
  - Repeated "coming soon" modals create "vaporware" perception
  - Increases the cognitive load of remembering which actions actually work

### B. Hide future actions entirely; only show what works

- **Why rejected:**
  - Users don't know what's coming — reduces excitement and anticipation
  - No signal to users that multimodal capabilities are planned
  - Harder to test interest/demand for future features
  - The menu looks sparse with only 3 items — less compelling first impression

### C. Enable all actions but route unimplemented ones to a generic chat response

- **Why rejected:**
  - Violates the trust contract: the interface implies a specific capability exists
  - "I can't do that yet" from Aura after a structured action selection feels like a broken promise
  - Users cannot distinguish between "not implemented" and "broken"
  - Makes debugging harder — is the upload failing or is the feature not built?

### D. Build minimal stubs for all actions (basic analysis even without full pipeline)

- **Why rejected:**
  - Increases Stage 0 scope significantly
  - Stub quality would be poor — better to not offer a capability than offer a bad version
  - Diverts engineering time from the decision engine, which is higher priority
  - Creates technical debt: stubs must be replaced with real implementations later

## Consequences

### Positive

- **Honest interface:** Users know exactly what works and what is coming
- **Trust preservation:** No silent failures, no broken promises
- **Reduced scope:** Stage 0 focuses on working capabilities only
- **Demand signal:** Disabled items generate curiosity and can be tracked (if users attempt to tap them)
- **Clean upgrade path:** Enabling a feature means flipping a flag and ensuring the pipeline passes tests
- **Engineering focus:** Team focuses on decision engine instead of attachment stubs

### Negative

- The menu looks partially disabled — may feel unfinished to some users
- Design partners may want capabilities before they are ready
- "Coming later" labelling requires careful wording to avoid vaporware perception

### Risks

| Risk | Mitigation |
|---|---|
| Users interpret disabled items as poor product quality | Communicate roadmap to design partners; label clearly as "Coming later" not "Broken" |
| Design partners are frustrated by limitations | Set expectations during onboarding; focus feedback on decision quality, not attachment breadth |
| Demand signal from disabled items is noisy | Do not over-interpret taps on disabled items; use partner interviews for real demand data |
| Enabling a future action creates integration bugs | Each action must pass full acceptance test suite before being enabled; never enable partially |

## Architecture Impact

- Attachment menu items stored in a configuration array with `enabled: boolean` and `status: 'active' | 'coming-later'`
- Each action has a defined `actionType` that maps to a handler; disabled actions have no handler
- Menu rendering checks `enabled` flag and applies appropriate visual treatment
- No conditional logic scattered across components — single source of truth for capability state

## Database Impact

- No database changes required for the gating mechanism itself
- Enabled actions (wardrobe item, outfit photo, inspiration image) use existing `wardrobe_items` and message/attachment tables

## AI Impact

- Aura receives attachment metadata only for enabled actions
- No prompt changes needed for disabled actions (they never reach the model)
- When "Add wardrobe item" is used, Aura context builder includes the new item

## UX Impact

- Clear visual hierarchy: enabled actions are full contrast with interactive affordance; disabled actions are greyed with "Coming later" label
- Plus-to-close animation works regardless of which actions are enabled
- Responsive layout handles varying numbers of enabled/disabled items
- Mobile-first design — menu is touch-friendly with adequate tap targets

## Cost Impact

- **Saves cost:** No engineering time spent on stubs for unimplemented features
- **Saves cost:** No API calls for actions that don't have a backend
- **Negligible cost:** Gating configuration is trivial to implement

## Scalability Impact

- Configuration-driven gating scales to any number of actions
- New actions can be added to the disabled list before implementation and enabled when ready
- No scaling concerns — this is a client-side UI decision

## Security/Privacy Impact

- Disabled actions cannot be triggered — no data is sent for actions that are "Coming later"
- Enabled upload actions must implement full privacy safeguards (private bucket, EXIF removal, signed URLs)
- No client-side bypass possible — disabled actions have no server-side handler

## Long-Term Moat Impact

- **Indirect positive:** Preserves trust, which is a core moat component
- **Indirect positive:** Ensures that every enabled capability meets the full quality bar
- **Neutral:** The gating mechanism itself is not a differentiator; the capabilities behind it are

## Implementation Stage

- **Gating mechanism:** Stage 0A (Days 1–14)
- **Enabled actions (wardrobe item, outfit photo, inspiration):** Stage 0A–0B (Days 1–30)
- **Full attachment menu with Photo Intelligence:** Stage 3 (Weeks 10–14)

## Exit Criteria

- Enabled actions pass full end-to-end acceptance tests
- Disabled actions are visually distinct, labelled, and non-interactive
- No silent failures when tapping disabled items
- No error states, loading spinners, or partial functionality for disabled items
- Design partners understand the distinction (verified in interviews)

## Revisit Conditions

- If design partners strongly request a specific disabled action (e.g., "Compare two outfits"), evaluate whether a minimal working version can be built without the full Photo Intelligence pipeline
- If the number of disabled items significantly exceeds enabled items (creating a "vaporware" appearance), consider hiding the least-relevant disabled items rather than showing them all
- When Photo Intelligence (Stage 3) is ready, re-evaluate the full menu structure — the exact action list may have evolved based on usage data
