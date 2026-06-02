# Architecture Principles

> The 10 commandments of FITORA's system design.

These principles are the guardrails. Every decision, every feature, every line of code must obey them without exception.

---

## 1. Modularity Over Monolith

**Every feature is an island. No hard dependencies between features.**

```
feature-a/                  feature-b/
├── logic/                  ├── logic/
└── components/             └── components/
```

- If feature-a is deleted, feature-b must still compile and run.
- Import paths must never go `../../feature-x`. Use absolute imports or shared interfaces.
- Shared logic goes in `lib/`, `components/`, or `types/`. Never in a feature folder.

## 2. Type Safety is Non-Negotiable

**TypeScript strict mode is law. No `any`. No `// @ts-ignore`.**

- Every function input and output is typed.
- API contracts are defined as types and shared between frontend and backend.
- Database queries use generated types (supabase-generated).
- Zod schemas validate all external data — AI responses, API payloads, form inputs.

```ts
// Bad
const res = await fetch(url)
const data = await res.json() // data: any

// Good
const res = await fetch(url)
const data = apiResponseSchema.parse(await res.json())
```

## 3. Server-First Where Possible

**Do work on the server. Ship HTML. Hydrate only what's necessary.**

- Use Next.js App Router with Server Components by default.
- Client components are the exception, not the rule. Mark with `'use client'` explicitly.
- API calls from Server Components hit edge functions in the same region.
- Client-side state is minimal by design.

## 4. Fail Fast, Handle Gracefully

**Catch errors at the system boundary. Propagate nothing.**

- Zod validation on all API inputs.
- Default error boundaries for feature areas.
- AI responses are validated before touching the UI.
- Every crash is logged, every error has a user-friendly fallback.

## 5. Consistency Over Pattern Novelty

**Use established patterns. Don't invent new abstractions unless the problem demands it.**

- Use shadcn/ui components. Extend, don't replace.
- Use established Next.js patterns. No custom router. No DIY framework.
- If a library solves 80% of the need, use it. Don't hand-roll TLS.

## 6. Client Data Syncs from One Source

**All client-side data flows through a single truth.**

- Supabase is the single source for server data.
- Zustand is the single source for client-side state.
- No local component state that duplicates server state.
- Real-time subscriptions (Supabase) keep everything in sync.

## 7. Security is Not a Feature, It's a Foundation

**Assume breach. Verify everything.**

- RLS (Row Level Security) rules in Supabase define data access.
- API routes validate user context on every request.
- AI system prompts are server-side only. Never expose prompt engineering to the client.
- Input sanitization at every boundary.
- User data is encrypted and isolated. See `ops/engineering/API-SECURITY.md`.

## 8. AI is an Infrastructure Layer

**AI is not a feature. It is a fundamental building block.**

- AI modules are in `lib/ai/`, not `features/ai/`.
- The same AI engine powers the Stylist, the Try-On, and the Chat.
- AI agents are defined in prompts, hardcoded in modules, and controlled by guardrails.
- AI decisions are logged, auditable, and reversible.

## 9. Performance is a Feature

**Every millisecond matters for user trust.**

- Images use `next/image` with automatic optimization.
- Fonts are `next/font` with subsetting.
- Fonts go next, data with streaming, components with lazy loading.
- Re-render boundaries at the correct granularity (React.memo, useMemo, useCallback, etc.).
- Metrics are visible. If we can't measure it, we don't ship it.

## 10. Documentation is Code

**If it isn't documented, it doesn't exist.**

- Each major feature has a README in `ops/`.
- API changes require updating the corresponding doc.
- AI prompts live in `ops/prompts/`, not in code.
- Decision records are written before code is merged.

---

## Architecture Tenets by Ecosystem

### Frontend (Next.js + Tailwind + React)

```
# Component hierarchy
Atoms (shadcn/ui)
  → Molecules (reusable 2-3 UI)
  → Organisms (domain-specific)
  → Pages (route-specific, lightweight)
```

### Backend (Next.js API + Supabase Edge)

```
# Data flow
User → React Server Component → Server Action / tRPC → Supabase → PostgreSQL
User → Client Component → API Route (Edge) → Business Logic → Supabase → PostgreSQL
```

### AI Layer

```
# Every AI call follows
User Action → Context Prep → Prompt → LLM → Guardrail → Parse → Action
```

### Infrastructure

```
# Stack
Next.js 15 (App Router)
├── Supabase (PostgreSQL + Edge Functions + Auth + Realtime + Storage)
├── Tailwind CSS (styling)
├── shadcn/ui (accessible component primitives)
├── Zustand (client state)
└── Vercel (hosting, CDN, edge network)
```

## The Golden Thread

```
User → Next.js Page → Server Component → Business Logic → Supabase → Response
  │                                         │           ↳ Realtime updates
  │                                         ↳ AI Layer → LLM → Guardrails
  │                                         ↳ Edge Functions
  ↓
  ← Motion Design ← Component System ← Tailwind ← Design Tokens
```