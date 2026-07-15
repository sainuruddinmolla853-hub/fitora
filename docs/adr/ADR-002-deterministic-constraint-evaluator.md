# ADR-002: Deterministic Constraint Evaluator

| Field | Value |
|---|---|
| **Status** | Accepted |
| **Date** | 2026-07-15 |
| **Deciders** | Sainur (Founder) |
| **Canonical reference** | [fitora_product_strategy.md — Stage 1](file:///C:/Users/sainu/.gemini/antigravity-ide/brain/12d4b89c-f15a-4eb8-830e-2af8a6b26be2/artifacts/fitora_product_strategy.md) |

---

## Context

FITORA's Decision Engine V1 uses an LLM to generate outfit candidates from the user's wardrobe. These candidates must respect hard constraints: owned-items-only, climate comfort limits, budget caps, formality requirements, excluded items/colors, and modesty requirements.

LLMs are well-documented as treating explicit constraints as soft preferences. A user who says "only use clothes I own" may receive a recommendation that includes an item the user does not own, because the LLM judged the outfit would look better with it. A user in Kolkata's 38°C humidity may receive a wool blazer recommendation because the training data over-represents temperate-climate fashion.

The strategy's trust contract states: hard constraints may never be overridden by LLM preference. This creates a direct contradiction if the LLM is both the candidate generator and the constraint verifier.

## Problem

How should FITORA validate that LLM-generated outfit candidates satisfy hard constraints?

If hard constraints are not reliably enforced:
- Users lose trust ("it suggested clothes I don't own")
- Climate-inappropriate recommendations cause real discomfort
- Budget violations waste user time
- The trust contract is broken before the product proves value

## Why the Problem Exists

LLMs generate plausible, contextually appropriate text — but they do not reliably enforce negative constraints. Asking the same LLM "did you violate any constraints?" is unreliable because:
1. LLMs are overconfident in their own output
2. Self-evaluation shares the same biases as generation
3. Non-deterministic output means the same validation prompt may produce different results
4. There is no audit trail — the model's "yes, I checked" is not verifiable

## Decision

**Build a deterministic TypeScript rules engine for hard-constraint validation.** The LLM generates candidates; the rules engine gates them. The two systems have distinct, non-overlapping responsibilities.

### Architecture

```
User request
→ Intent classification
→ Verified context retrieval (StyleDNA, wardrobe, conversation)
→ Hard-constraint extraction
→ LLM-assisted candidate generation (5–15 candidates)
→ Schema validation (Zod)
→ Deterministic constraint validation (TypeScript rules engine)
→ Surviving candidates ranked by preference
→ Truth and evidence validation
→ Aura explanation (LLM-assisted)
```

### Candidate Contract

```typescript
type OutfitCandidate = {
  id: string;
  itemIds: string[];
  occasionTags: string[];
  climateTags: string[];
  formality: 'casual' | 'smart-casual' | 'formal';
  estimatedWarmth: 1 | 2 | 3 | 4 | 5;
  requiresPurchase: boolean;
  estimatedPurchaseCost?: number;
  explanationSeed: string;
};
```

### Constraint Contract

```typescript
type OutfitConstraints = {
  ownedItemsOnly: boolean;
  maximumWarmth?: number;
  maximumBudget?: number;
  allowedItemIds?: string[];
  excludedItemIds?: string[];
  excludedColors?: string[];
  requiredFormality?: 'casual' | 'smart-casual' | 'formal';
  modestyRequirements?: string[];
  requiredCategories?: string[];
  prohibitedCategories?: string[];
  comfortPriority?: boolean;
};
```

### Hard-Constraint Validation Rules

| Constraint | Violation condition | Result |
|---|---|---|
| `ownedItemsOnly = true` | Candidate `itemIds` contains an ID not in verified wardrobe | Reject candidate |
| `maximumWarmth` set | `estimatedWarmth` exceeds threshold | Reject candidate |
| `maximumBudget` set | `estimatedPurchaseCost` exceeds budget | Reject candidate |
| No-purchase request | `requiresPurchase = true` | Reject candidate |
| `requiredFormality` set | Candidate `formality` does not match | Reject candidate |
| `excludedItemIds` set | Candidate contains excluded item | Reject candidate |
| `excludedColors` set | Candidate items include excluded color | Reject candidate |
| `requiredCategories` set | Required category missing from candidate | Reject candidate |
| `prohibitedCategories` set | Prohibited category present in candidate | Reject candidate |

### Failure Behavior

1. Generate candidate set (5–15 candidates)
2. Validate every candidate against hard constraints
3. If ≥1 candidate survives → rank surviving candidates and present best
4. If all fail → regenerate **once**, passing structured rejection reasons as additional guidance
5. Validate regenerated candidates
6. If all still fail → return an honest limitation explanation to the user
7. **Never** enter an unlimited regeneration loop

## Alternatives Considered

### A. Use a secondary LLM call to verify constraints

- **Why rejected:**
  - LLM self-verification is non-deterministic — the same input may pass or fail on different runs
  - Doubles inference cost and latency per decision
  - No audit trail — the model's "yes, valid" is not programmatically verifiable
  - Cannot guarantee 0% hard-constraint violation rate, which is a trust-contract requirement
  - Debugging constraint failures requires inspecting opaque model reasoning

### B. Embed constraints directly in the generation prompt and trust the output

- **Why rejected:**
  - Well-documented LLM limitation: negative constraints are frequently violated
  - "Only use items from this list" is routinely ignored when the model judges the outfit would be better with an unlisted item
  - No separation of concerns — generation and validation are conflated
  - Trust contract violation is a matter of when, not if

### C. Fine-tune a model specifically for constraint-respecting generation

- **Why rejected:**
  - Requires a training dataset that does not yet exist
  - Fine-tuning cost and maintenance overhead are disproportionate for a pre-scale product
  - Still does not guarantee 0% violation rate
  - Premature optimization — the deterministic evaluator provides the same guarantee at far lower cost and complexity

### D. Use a formal constraint solver (SAT/SMT)

- **Why rejected:**
  - Over-engineered for the current constraint complexity
  - Fashion constraints are mostly set-membership checks and threshold comparisons, not combinatorial optimization
  - Adds a dependency and integration complexity that is not justified at this scale
  - May be revisited if constraint complexity increases significantly (e.g., multi-day packing optimization)

## Consequences

### Positive

- **Guaranteed hard-constraint compliance:** Every recommendation has been programmatically verified
- **Lower latency:** TypeScript validation runs in <10ms vs. 1–5 seconds for a secondary LLM call
- **Lower cost:** No additional inference cost for validation
- **Debuggable:** Every validation decision has an inspectable, deterministic trace
- **Repeatable:** Same input always produces same validation result
- **Auditable:** Validation logic is in version control, testable, and reviewable
- **Benchmarkable:** Constraint violation rate can be measured precisely against the evaluation benchmark
- **Explainable:** When a candidate is rejected, the exact constraint violation is known and can inform regeneration

### Negative

- Constraint logic must be manually maintained as new constraint types are added
- TypeScript rules may not capture nuanced constraints (e.g., "formal enough for a creative agency" is subjective)
- Initial development time for the rules engine (~2–3 days)

### Risks

| Risk | Mitigation |
|---|---|
| Rules become too rigid for nuanced fashion | Separate hard constraints (must-enforce) from soft preferences (ranking input); only hard constraints are deterministic |
| New constraint types require code changes | Constraint contract is extensible; new fields can be added without restructuring |
| LLM generates candidates that all fail validation | Bounded regeneration (once) with structured feedback; honest failure message if all fail again |
| Constraint extraction from natural language is imperfect | Start with explicit UI inputs for key constraints (occasion, climate, budget, owned-only); iterate on NL extraction later |

## Architecture Impact

- New `lib/aura/constraint-evaluator.ts` module with pure functions
- Candidate schema validated with Zod before constraint evaluation
- Constraint evaluation returns `{ passed: boolean; violations: string[] }` per candidate
- Validation results logged for benchmark analysis
- Clean separation: LLM generates, TypeScript validates, LLM explains

## Database Impact

- `decision_candidates` table stores all generated candidates with validation results
- `decision_evidence` table links recommendations to constraint validation outcomes
- Constraint definitions stored per decision for audit

## AI Impact

- LLM generates candidates with structured output schema (Zod-enforced)
- LLM receives structured rejection reasons when regeneration is triggered
- LLM is not asked to self-verify constraints
- Aura explanation layer receives validated candidates and constraint context

## UX Impact

- User sees only validated recommendations — never a constraint-violating suggestion
- If all candidates fail, user receives an honest message explaining the constraint conflict
- Constraint inputs (occasion, climate, budget, owned-only) are explicit UI controls, not solely inferred from natural language

## Cost Impact

- **Saves cost:** Eliminates secondary LLM verification call (saves ~50% of per-decision inference cost)
- **Negligible compute:** TypeScript validation is microsecond-level
- **Development cost:** ~2–3 days for initial implementation; ongoing maintenance is low

## Scalability Impact

- TypeScript validation scales linearly with candidate count — negligible performance impact
- No external service dependency for validation
- Rules engine runs entirely in-process

## Security/Privacy Impact

- No additional data sent to external services for validation
- Constraint evaluation happens server-side — user constraints are not exposed to client

## Long-Term Moat Impact

- **Very high:** Deterministic validation creates a measurable, auditable quality standard
- Competitors using LLM-only approaches cannot guarantee 0% constraint violation
- Benchmark data against the evaluator compounds over time
- Foundation for more sophisticated evaluation (combinatorial constraints, multi-day planning) in later stages

## Implementation Stage

**Stage 1** (Days 46–60 in the 90-day plan)

## Exit Criteria

- Hard-constraint violation rate = 0% in the 200-scenario benchmark
- All constraint types in the contract are implemented and tested
- Bounded regeneration works correctly (one retry, then honest failure)
- Validation results are logged for every decision
- No uncontrolled regeneration loops in any test case

## Revisit Conditions

- If constraint complexity increases significantly (e.g., multi-day packing with laundry constraints, cross-garment material compatibility), consider augmenting with a more sophisticated solver
- If subjective constraint interpretation becomes a bottleneck (e.g., "formal enough for..."), consider a lightweight classification step before constraint extraction — but keep the deterministic evaluator for hard constraints
- If the bounded regeneration (one retry) is insufficient for most constraint-conflict cases, consider increasing to two retries — but never remove the upper bound
