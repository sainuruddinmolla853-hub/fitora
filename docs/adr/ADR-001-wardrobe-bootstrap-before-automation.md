# ADR-001: Wardrobe Bootstrap Before Automation

| Field | Value |
|---|---|
| **Status** | Accepted |
| **Date** | 2026-07-15 |
| **Deciders** | Sainur (Founder) |
| **Canonical reference** | [fitora_product_strategy.md — Stage 0B](file:///C:/Users/sainu/.gemini/antigravity-ide/brain/12d4b89c-f15a-4eb8-830e-2af8a6b26be2/artifacts/fitora_product_strategy.md) |

---

## Context

FITORA's core value loop — the Decision Loop — requires Aura to know what clothes the user actually owns. Without verified wardrobe data, every outfit recommendation is either generic advice or a hallucination.

The original roadmap placed "Wardrobe Intelligence V1" (automated image classification, background removal, duplicate detection, batch scanning) at Stage 2, approximately weeks 6–10. However, the Decision Engine V1 at Stage 1 (weeks 3–6) already needs wardrobe context to produce wardrobe-grounded recommendations. Stage 0 also calls for "wardrobe state detection" — implying the system can determine whether a user has a wardrobe.

This creates a dependency gap: the decision engine needs wardrobe data weeks before the automated wardrobe pipeline exists.

## Problem

How do users create a usable wardrobe before automated visual classification is built?

Without resolving this:
- Stage 1's "owned-only" recommendations cannot function
- Design partners cannot test the decision loop
- The core value proposition ("help me choose from what I own") is untestable
- Engineering effort on the Decision Engine is wasted without input data

## Why the Problem Exists

The original blueprint treated wardrobe intelligence as a monolithic feature — combining manual entry, image processing, classification, duplicate detection, and compatibility graph into a single stage. This made the simplest version (manual item entry) wait for the most complex version (automated visual classification).

## Decision

**Introduce Stage 0B — Wardrobe Bootstrap Lite** as a dedicated stage between Stage 0A (Aura Reliability) and Stage 1 (Decision Engine V1).

Stage 0B provides a manual/semi-manual item entry flow:

```
Add item
→ Optionally attach a garment photo
→ User manually confirms item metadata (category, color, fit, season, occasions)
→ Item becomes available to Aura
```

Minimum item schema:

```typescript
type WardrobeBootstrapItem = {
  id: string;
  userId: string;
  name: string;
  category: 'top' | 'bottom' | 'outerwear' | 'footwear'
           | 'accessory' | 'traditional' | 'other';
  primaryColor: string;
  secondaryColors?: string[];
  fit?: 'slim' | 'regular' | 'straight' | 'relaxed' | 'oversized';
  season?: string[];
  occasions?: string[];
  imagePath?: string;
  status: 'available' | 'laundry' | 'archived';
  createdAt: string;
  updatedAt: string;
};
```

Stage 0B **includes**:
- Manual item creation form
- Optional private image attachment
- User-confirmed metadata
- Item editing, deletion, and archiving
- Availability status
- Basic filtering
- Reliable retrieval by Aura

Stage 0B **explicitly excludes** (these remain Stage 2):
- Automatic background removal
- Automatic material detection
- Automatic garment classification from image
- Batch scanning
- Duplicate detection
- Automatic compatibility graph
- Embedding-based similarity
- Automatic wardrobe-gap intelligence

## Alternatives Considered

### A. Wait for full Wardrobe Intelligence V1

- **Why rejected:** Blocks the Decision Engine for weeks. Design partners cannot test the core loop. Engineering time on the decision engine is wasted without test data.

### B. Text-only item entry (no image at all)

- **Why rejected:** Images provide visual grounding for the user and future automation. Allowing optional photos costs little and creates a migration path to Stage 2 image processing.

### C. Pre-seed dummy wardrobe data for design partners

- **Why rejected:** Fake data produces fake evaluation results. The decision loop must be tested with real user wardrobes to produce meaningful outcome data. Dummy data also violates the trust contract (FITORA never invents what the user owns).

### D. Build a minimal automated classifier alongside manual entry

- **Why rejected:** Premature. Classification quality requires evaluation infrastructure that does not exist yet. Manual confirmation is the only trustworthy source of item metadata at this stage. Adding a classifier increases scope and risk without improving Stage 1 decision quality.

## Consequences

### Positive

- Unblocks the Decision Engine V1 immediately
- Design partners can populate real wardrobes in days, not weeks
- Every item is user-confirmed — highest trust level
- The schema is designed for forward compatibility with Stage 2 automation
- Outcome data from real wardrobes begins compounding immediately
- Clear, small engineering scope (form + database + retrieval)

### Negative

- Manual entry creates friction — users must type item details
- Wardrobe size may be smaller than with automated scanning
- Some users may not enter enough items for useful recommendations
- The manual flow may feel "low-tech" compared to image-first competitors

### Risks

| Risk | Mitigation |
|---|---|
| Users enter too few items | Design-partner contract requires ≥10 items; monitor and support |
| Metadata quality is poor | Constrained input fields (dropdowns for category, color); review during partner interviews |
| Schema changes needed later | Schema includes optional fields and extensible category list |
| Manual entry feels tedious | Optimize form UX; keep required fields minimal (name, category, color); optional fields are optional |

## Architecture Impact

- New or extended `wardrobe_items` table with the bootstrap schema fields
- New wardrobe entry form component (client-side)
- Server action or API route for CRUD operations
- Aura context builder must retrieve confirmed items by user ID
- Private Supabase storage bucket for optional item images

## Database Impact

- `wardrobe_items` table must support all fields in `WardrobeBootstrapItem`
- RLS policy: users can only access their own items
- Index on `userId` + `status` for efficient retrieval
- Soft delete support (`archived` status or `deletedAt` timestamp)

## AI Impact

- Aura's context retriever must include wardrobe items in the prompt context
- Items must be referenced by confirmed fields only (no image-inferred metadata without user confirmation)
- "Owned-only" constraint validation requires matching candidate `itemIds` against confirmed item records

## UX Impact

- New wardrobe entry page/flow accessible from dashboard and Aura
- Simple form: name, category (dropdown), primary color (picker or dropdown), optional secondary colors, optional fit, optional season, optional occasions, optional photo
- Item list view with basic filtering (category, color)
- Edit and archive/delete actions per item
- Availability toggle (available / laundry)

## Cost Impact

- Minimal — no AI inference cost for item entry
- Small Supabase storage cost for optional images
- Engineering time: estimated 5–10 days for a solo developer

## Scalability Impact

- Manual entry does not scale to 100+ items per user — but that is not the goal at this stage
- Stage 2 automation replaces this as the primary entry path
- Bootstrap items remain valid and do not need re-entry

## Security/Privacy Impact

- Item images stored in private Supabase bucket
- EXIF/location metadata stripped on upload
- RLS enforced on all wardrobe queries
- No image data shared with third parties at this stage

## Long-Term Moat Impact

- **Positive:** Real wardrobe data begins compounding from day one
- **Positive:** Every item is user-confirmed, providing the highest-trust data layer
- **Positive:** Decision outcomes against real wardrobes create the Outfit Outcome Dataset early
- **Neutral:** Manual entry is replaced by automation in Stage 2, but bootstrap items remain

## Implementation Stage

**Stage 0B** (Days 15–30 in the 90-day plan)

## Exit Criteria

- 15–20 design partners onboarded
- Minimum 10 confirmed wardrobe items per design partner
- Wardrobe retrieval succeeds reliably in Aura context
- Owned-only recommendations use verified item IDs only
- Invented item incidents = 0

## Revisit Conditions

- If design partners consistently report that manual entry is too slow and wardrobe sizes remain below 10 items after UX improvements, consider bringing forward a minimal automated classification (pre-fill suggestions that the user confirms).
- If the `WardrobeBootstrapItem` schema proves insufficient for Stage 1 candidate generation, extend the schema — do not introduce unconfirmed automated fields.
