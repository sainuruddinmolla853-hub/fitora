# Decision Logs (ADRs)

> Architecture Decision Records (ADRs) for FITORA.

---

## What is an ADR?

An Architecture Decision Record (ADR) is a document that captures an important architectural decision made along with its context and consequences.

## ADR Policy

- Every major technical or product decision gets an ADR.
- ADRs are immutable after acceptance (but can be superseded by a new ADR).
- ADRs are numbered sequentially (e.g., `ADR-0001`)
- ADRs live in `ops/decisions/` and are linked from the relevant operational docs.

## ADR Template

See [`TEMPLATE.md`](TEMPLATE.md) for the standard format.

## ADR Registry

| ADR | Title | Status | Date |
|-----|-------|--------|------|
| ADR-0001 | Document structure: `ops/` folder layout | Adopted | 2026-05-23 |
| ADR-0002 | Framework: Next.js 15 + App Router | Accepted | (todo) |
| ADR-0003 | Auth: Supabase Auth | Accepted | (todo) |

## Process

1. **Identify:** A decision needs to be made.
2. **Write:** Create a new ADR using the template.
3. **Review:** Post in `#architecture` for team review.
4. **Decide:** Team discussion. State is either `Accepted`, `Rejected`, or `Superseded`.
5. **Document:** Update the registry and link from relevant docs.