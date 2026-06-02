# Prompt Versioning

> How FITORA versions, deploys, and rolls back AI prompts.

---

## Why Version Prompts?

A prompt change is as dangerous as a code change. One word can change the AI's personality, output format, or decision boundary. Versioning enables:
- **Auditing:** Who changed what, when, and why.
- **Rollback:** Revert to the last known good prompt in seconds.
- **Shadow Testing:** Run new prompts against live traffic without impacting users.
- **Regression Testing:** Ensure prompt changes don't break existing behaviors.

## Version Scheme

**Format: `MAJOR.MINOR.PATCH`**

| Level | Impact | Examples |
|-------|--------|----------|
| **MAJOR** | Breaking change. Output schema changed. AI behavior fundamentally different. | Changed from recommending 3 items to 5. Changed output from JSON to structured text. |
| **MINOR** | New capability. Behavior changes, but output schema stays the same. | Added glow-up advice. Added budget-awareness. |
| **PATCH** | Fix, refinement, subtle tonality change. | "Warm" instead of "cute" in tone. Fixed a typo in instructions. |

## Versioning Workflow

```
1. New Prompt Idea
       │
       ▼
2. Create as draft: lib/ai/prompts/[name]-vX.Y.Z-draft.md
       │
       ▼
3. Test locally with test suite
       │
       ▼
4. Review & approve (PR + ADR for Major)
       │
       ▼
5. Deploy to staging (10% traffic)
       │
       ▼
6. Monitor metrics (accuracy, response time, error rate)
       │
       ▼
7. Promote to production (100% traffic)
       │
       ▼
8. If issues: rollback to previous version
       │
       ▼
9. Retire old version after 30 days (archive to ops/prompts/archive/)
```

## File Naming

```
lib/ai/prompts/
├── outfit-styling.md                   # Current production version
├── outfit-styling-v1.1.3.patch         # Patch diff (for reference)
├── archive/
│   ├── outfit-styling-v1.1.2.md
│   ├── outfit-styling-v1.1.1.md
│   └── outfit-styling-v1.0.0.md
```

## Deployment

### Prompts as Code (Recommended)

Prompts are versioned in Git alongside code. They are baked into the Docker image at build time.

```ts
// Load prompt at build time
import outfitStylingPrompt from '@/lib/ai/prompts/outfit-styling.md';
const current = matter(outfitStylingPrompt).content;
```

### Hot Swapping (Advanced)

For rapid iteration, prompts can be stored in a database (Redis / Supabase KV) and fetched at runtime. This requires careful control:

- Only `ops/` and `admin` roles can edit live prompts.
- Changes are logged and auditable.
- Automatic rollback on error rate spike.

## Rollback

```
Detection Phase
  └── Error rate > 1% for a given prompt → Alert
       │
       ▼
Auto-Rollback
  └── Replace current prompt file with last known good version
       │
       ▼
Manual Review
  └── Post-mortem analysis of the bad prompt
```