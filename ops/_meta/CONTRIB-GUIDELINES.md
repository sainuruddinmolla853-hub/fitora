# Contribution Guidelines

> How to add, modify, or remove any part of FITORA's Operating System.

---

## Adding New Files

### To `ops/`

1. **Decide where it belongs.** Every document has a home. If a section doesn't apply, create a folder in `ops/`.
2. **Follow naming conventions.** See `NAMING-CONVENTIONS.md`.
3. **Update the README.** If a new folder is created, add it to `ops/README.md`.
4. **Write for the stranger.** Assume a new reader has **zero context**.

### To Source Code

1. **Architecture first.** Check `ops/architecture/` to confirm the design is already decided.
2. **Document the decision.** If the design is new, create a decision record first (see `ops/decisions/`).
3. **Add to the README.** If it's a new feature area, add a `README.md` inside `ops/engineering/`.
4. **Test everything.** If it's a new feature path, it's covered.

## Modifying Existing Files

### System-Wide Changes (API, Infrastructure, Security)

1. Create an ADR in `ops/decisions/`.
2. Update the relevant `ops/` documentation.
3. Notify the team via PR in the `#architecture` channel.

### Feature Changes

1. Update the relevant `ops/ai/` or `ops/ux/` file.
2. Update feature-specific docs in `ops/product/`.

## Decision Records (ADRs)

For any architectural or product-level decision:

1. Copy `ops/decisions/TEMPLATE.md`.
2. Fill it in. Be specific.
3. Submit as a PR.
4. Link it at the top of the relevant doc.

## Code Review Checklist

Every PR must pass the following mental checklist before being merged:

- [ ] Does it follow the Architecture Principles? (`ops/_meta/ARCHITECTURE-PRINCIPLES.md`)
- [ ] Does it follow the Naming Conventions? (`ops/_meta/NAMING-CONVENTIONS.md`)
- [ ] Is the corresponding `ops/` doc updated?
- [ ] Is new functionality tested? (unit, integration, or manual)
- [ ] Is the AI prompt updated if applicable?
- [ ] Are edge cases handled?
- [ ] Is the code type-safe (no `any`, no `ts-ignore`)?
- [ ] Is performance acceptable (no unnecessary renders, no duplicate fetches)?

## Emergency Changes

If an issue is critical, the above rules can be bypassed — but:

1. Create a retroactive ADR within 48 hours.
2. Update all affected docs.
3. Notify the team in `#incident-response`.

## Maintenance

- **Weekly:** Review `ops/build-logs/INCIDENTS.md` for recurring issues. Update `ops/technical-debt/`.
- **Bi-weekly:** Triage `ops/roadmap/` and update priorities.
- **Monthly:** Review ADRs. Close or update stale ones.

## Communication Channels

| Topic | Channel / Format |
|-------|-----------------|
| New architecture | PR + ADR + `#architecture` |
| UX changes | Figma + PR + `@design-team` |
| AI / prompt changes | PR + `ops/prompts/` + `@ai-team` |
| Bug fix | PR + test |
| Hotfix | Quick PR + retroactive ADR |
| Weekly sync | Notion + `#general` |
