# System Architecture Overview

> How the pieces of FITORA fit together at 10,000 feet.

---

## The Core Stack

```
┌─────────────────────────────────────────┐
│              PRESENTATION               │
│   Next.js 15 (App Router)               │
│   Tailwind CSS + shadcn/ui              │
│   React Server Components (default)     │
│   Client Components for interactivity   │
└─────────────┬───────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│             APPLICATION                 │
│   ├─ AI & Intelligence (lib/ai/)        │
│   ├─ Ecommerce (lib/api/)               │
│   ├─ Social (lib/api/)                    │
│   ├─ Seller (lib/api/)                    │
│   └─ Analytics (lib/tracking/)            │
└─────────────┬───────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│              BACKEND                    │
│   ├─ Supabase Edge Functions            │
│   ├─ AI Model APIs (Anthropic, Gemini)    │
│   ├─ Try-On APIs (Runway, Blackbird)    │
│   └─ External APIs (Stripe, SendGrid)   │
└─────────────┬───────────────────────────┘
              │
              ▼
┌─────────────────────────────────────────┐
│              DATA                       │
│   ├─ PostgreSQL (production, replicated)│
│   ├─ Supabase Realtime                  │
│   ├─ Image Storage (CDN-backed)         │
│   └─ Redis (rate limiting, sessions)     │
└─────────────────────────────────────────┘
```

## Guiding Principles

### 1. Edge-First, Server-First, Client-Lazy

```
User Request
    │
    ▼
Vercel Edge (CDN/Cache hit?)  ── Yes ──→ Return cached response
    │
    No
    ▼
Next.js Server Component (fetch data)
    │
    ▼
Edge Function (auth, validation)
    │
    ▼
Supabase (data)
    │
    ◄──── Supabase Realtime pushes updates
```

### 2. AI is First-Class Infrastructure

AI is not a feature. It runs the core intelligence.

- Every major feature has an prompt + guardrail + model pipeline in `lib/ai/`.
- AI responses are always validated (Zod) before touching the UI.
- AI is logged and auditable.
- AI is corrected, not just "improved."

### 3. Supabase Is the Core Platform Layer

We are not abstracting away Supabase. It's the right abstraction.

- **Auth:** OAuth + email/password + magic links + PKCE
- **Database:** PostgreSQL with Row Level Security
- **Storage:** User uploads (avatars, style boards)
- **Realtime:** Subscriptions for live updates (cart, chat, orders)
- **Edge Functions:** Lightweight, serverless logic (rarely needed over Actions)

## Request Lifecycle

```
User visits /wardrobe
    │
    ▼
Server Component renders (no JS shipping)
  ├── Fetches user's wardrobe from Supabase
  ├── Fetches style DNA
  └── Passes data as props to children
    │
    ▼
Client Component detects "Try On" click
  ├── Streams response from AI
  ├── Displays generated image
  └── Logs interaction to analytics DB
    │
    ▼
Server Action on "Add to Outfit"
  ├── Validates user ownership
  ├── Inserts into outfits table
  └── Invalidates cache, triggers re-render
```

## Scaling Strategy

- **Vercel Pro $19/mo** → Enterprise plan as traffic scales
- **Supabase free tier** → Pro ($25/mo) → Team → Enterprise
- **AI spend** is the biggest variable. Currently Anthropic + Runway.
- **CDN:** Vercel provides automatic CDN caching for static assets and API responses.

## Technology Decisions

See [`ops/decisions/`](../decisions/) for the history behind each choice.

| Decision | Chosen | Rejected |
|----------|--------|----------|
| Framework | Next.js 15 App Router | Remix, Astro, SPA |
| Styling | Tailwind + shadcn/ui | MUI, Styled Components |
| Auth | Supabase Auth | Auth0, NextAuth |
| Database | Supabase (PostgreSQL) | MongoDB, Firebase |
| Client State | Zustand | Redux, Context |
| AI | Claude (Anthropic) | GPT-4, OpenAI |
| Hosted | Vercel + Supabase | AWS, GCP Custom |
