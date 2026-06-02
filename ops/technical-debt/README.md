# Technical Debt Prevention

> How FITORA prevents, tracks, and resolves technical debt.

---

## What is Technical Debt?

Technical debt is any code, design, or process that was originally created to save time but, left unchecked, will cost time in the future. Like financial debt, technical debt accrues interest — every day it's not addressed, it becomes harder and more expensive to fix.

## Debt Pyramid

```
                    ┌─────────┐
                    │  💀  │     Architects, leads must act
                    │Critical │
                   ─┴─────────┴─
                  ┌─────────────┐
                  │    High     │     This sprint or next
                  │             │
                 ─┴─────────────┴─
               ┌───────────────────┐
               │      Medium       │   Address within this quarter
               │                   │
              ─┴───────────────────┴─
            ┌───────────────────────┐
            │        Low           │    Address this year
            │                      │
           ─┴───────────────────────┴─
```

## Debt Tracking

All tech debt is tracked in `ops/technical-debt/DEBT-TRACKING.md` with the following fields:

| Field | Description |
|-------|-------------|
| ID | Unique identifier (e.g., DEBT-001) |
| Title | Short description |
| Description | Detailed explanation |
| Priority | Critical / High / Medium / Low |
| Impact | What happens if we don't fix it? |
| Effort | Hours / days to fix |
| Area | Frontend / Backend / AI / Database / DevOps |
| Created | Date |
| Due By | Target resolution date |
| Status | Open / In Progress / Resolved |
| Owner | Responsible engineer |

## Prevention Rules

1. **Security debt is always critical.** (Vulnerabilities, leaked secrets)
2. **Performance debt is high.** (Slow load times, unoptimized queries)
3. **Testing debt is medium.** (Missing tests, low coverage)
4. **Code style debt is low.** (Minor linting, formatting)

## Code Quality Gates

Every PR must pass:
- [ ] TypeScript strict mode (no `any`)
- [ ] ESLint (no warnings)
- [ ] Tests pass (unit + E2E)
- [ ] No `TODO` or `FIXME` without a ticket
- [ ] Documentation updated (if relevant)
- [ ] No duplicate code (DRY)
- [ ] Performance review (Lighthouse score > 90)

## Refactoring Plan

Planned refactors are tracked in `ops/technical-debt/REFACTOR-PLAN.md`. Every quarter, 20% of engineering time is allocated to resolving technical debt (or planning the next round of refactoring).