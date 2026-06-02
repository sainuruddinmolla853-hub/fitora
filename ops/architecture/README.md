# Architecture

> The blueprint of FITORA's system. Start here before touching any code.

---

## What Is This Section?

This section contains the **system-level documents** that define how FITORA is built, not how any single feature works. It is the map of the city, not the plans for one building.

## Files in This Section

| File | Purpose |
|------|---------|
| [`OVERVIEW.md`](OVERVIEW.md) | High-level system architecture diagram and narrative |
| [`DOMAIN-MODEL.md`](DOMAIN-MODEL.md) | Core business entities and their relationships |
| [`SYSTEM-DIAGRAMS.md`](SYSTEM-DIAGRAMS.md) | Visual system diagrams (C4, data flow, sequence) |
| [`DATA-FLOW.md`](DATA-FLOW.md) | How data moves through the system (user → action → response) |
| [`SECURITY-ARCHITECTURE.md`](SECURITY-ARCHITECTURE.md) | Authentication, authorization, encryption, audit trail |
| [`COMPONENT-ARCHITECTURE.md`](COMPONENT-ARCHITECTURE.md) | Frontend component structure and patterns |

## Who Is This For?

- **New engineers.** Start here before writing any code.
- **Architects.** Review before approving system-wide changes.
- **AI models.** Read this first to understand project structure before generating code.

## Mental Model

```
┌─────────────────────────────────────────┐
│                USER                     │
│  (Chrome, iOS, Android, Safari)         │
└─────────────┬───────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│            NEXT.JS 15                   │
│  ├─ App Router                            │
│  ├─ Server Components (default)           │
│  ├─ Client Components (exception)        │
│  ├─ Server Actions                        │
│  └─ Edge API Routes                       │
└─────────────┬───────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│            BUSINESS LAYER               │
│  ├─ AI Engine                             │
│  │  ├─ Style Intelligence               │
│  │  ├─ Try-On Models (image/real)       │
│  │  ├─ Glow-Up Engine                   │
│  │  └─ Voice / Chat                      │
│  │                                        │
│  ├─ Ecommerce Engine                      │
│  ├─ Social Engine                         │
│  └─ Seller Engine                         │
└─────────────┬───────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│           SUPABASE                      │
│  ├─ PostgreSQL (relational)             │
│  ├─ Edge Functions                      │
│  ├─ Realtime (subscriptions)            │
│  ├─ Auth (auth-helpers / PKCE)          │
│  └─ Storage (avatars, uploads)            │
└─────────────────────────────────────────┘
```