# FITORA Project Operating System

> **Atlas** — A living, versioned system for building the future of fashion intelligence.

---

## What This Is

This is the **single source of truth** for how FITORA is architected, designed, built, and evolved.

Every major decision, system design, and product specification lives here. When someone joins FITORA, this is where they start. When an AI needs context, this is what it reads first.

## Philosophy

- **Documentation is code.** If it's not here, it doesn't exist.
- **Write for the stranger.** Assume a new team member needs to contribute tomorrow.
- **Write for the AI.** Models can understand and maintain what is documented.
- **Version everything.** Nothing is final. Everything evolves.
- **Prevent debt by design.** Architectural decisions are written before code.

## Navigation

| Section | Purpose | Who Needs It |
|---|---|---|
| [`_meta/`](_meta/) | Naming conventions, contribution rules, architecture principles | Everyone |
| [`architecture/`](architecture/) | System blueprints, domain model, data flow | Engineers, Architects |
| [`ai/`](ai/) | AI/ML systems, models, guardrails, intelligence architecture | AI Engineers, PMs |
| [`prompts/`](prompts/) | Prompt templates, versioning, quality management | AI Engineers |
| [`ux/`](ux/) | User experience philosophy, journeys, emotional design | Designers, UX |
| [`design/`](design/) | Design system, tokens, components, layout grid | Designers, Frontend |
| [`product/`](product/) | Product vision, strategy, user research, monetization | Product, Leadership |
| [`ecommerce/`](ecommerce/) | Catalog, checkout, payment, inventory, orders | Commerce Engineers |
| [`seller-ecosystem/`](seller-ecosystem/) | Seller onboarding, store management, analytics | Seller Team |
| [`social/`](social/) | Feed, social commerce, influencer program, community | Social Team |
| [`engineering/`](engineering/) | API design, database, caching, real-time, edge | Backend, DevOps |
| [`scalable/`](scalable/) | Scaling strategy, CDN, load balancing, monitoring | DevOps, SRE |
| [`onboarding/`](onboarding/) | First experience, user segments, progression, recovery | Growth, UX |
| [`retention/`](retention/) | Activation, growth loops, gamification, nudges | Growth, Product |
| [`analytics/`](analytics/) | Event schema, metrics, tracking, funnels, AI insights | Analytics, Growth |
| [`experiments/`](experiments/) | A/B testing framework, active experiments, results | Product, Data |
| [`roadmap/`](roadmap/) | Short, mid, long-term roadmaps, completed milestones | Everyone |
| [`decisions/`](decisions/) | Architecture Decision Records (ADRs) | Engineers, Architects |
| [`build-logs/`](build-logs/) | Deployments, releases, incidents | Engineering |
| [`technical-debt/`](technical-debt/) | Debt tracking, refactor plans, legacy decisions | Engineering |

## Quick Reference

- **Naming Conventions**: [`ops/_meta/NAMING-CONVENTIONS.md`](_meta/NAMING-CONVENTIONS.md)
- **Architecture Principles**: [`ops/_meta/ARCHITECTURE-PRINCIPLES.md`](_meta/ARCHITECTURE-PRINCIPLES.md)
- **Contribution Rules**: [`ops/_meta/CONTRIB-GUIDELINES.md`](_meta/CONTRIB-GUIDELINES.md)
- **Current Phase**: See [`ops/roadmap/SHORT-TERM.md`](roadmap/SHORT-TERM.md)

## Version & Changelog

See [`ops/build-logs/RELEASES.md`](build-logs/RELEASES.md) for version history and [`ops/roadmap/`](roadmap/) for upcoming changes.

---

> "The best code is the code you don't write because the architecture already handled it."
