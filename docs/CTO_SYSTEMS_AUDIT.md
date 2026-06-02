# FITORA CTO Systems Audit & Strategic Roadmap
**Date:** May 31, 2026 | **Author:** Founder CTO

## 1. Complete Repository Audit
- **Frontend Stack:** Next.js 16.2.4 (App Router), React 19.2.4, Tailwind CSS v4, Framer Motion. 
- **Backend Stack:** Supabase SSR (Auth + DB) via Next.js Edge Middleware.
- **State of Codebase:** The Next.js boilerplate is clean but empty. No shadcn/ui atoms exist. The database schema has been pruned to focus on MVP, archiving premature scalability vectors (Social, AR, Seller). 

## 2. Dependency Graph
```mermaid
graph TD
    A[Next.js App Router] -->|Edge Middleware| B[Supabase Auth SSR]
    A --> C[Server Actions]
    C --> D[Supabase Postgres DB]
    C --> E[AI Gateway]
    E --> F[Gemini Flash: Intent]
    E --> G[Claude 3.5: Brain]
    E --> H[GPT-4o: Vision Ingestion]
    E --> I[Replicate: Flux.1 Try-On]
    A --> J[Zustand: Global State]
```

## 3. System Architecture Map
* **Edge Layer (Vercel):** Route protection, Auth token rotation, and AI stream proxying.
* **Compute Layer (Next.js Server Actions):** Heavy data mutations. Hides API keys. 
* **Data Layer (Supabase):** PostgreSQL with `pgvector`. Hardened by Row-Level Security (RLS).
* **AI Layer:** Multi-model router optimized for Latency (Flash) and Empathy (Claude).

## 4. Database Relationship Map
- `profiles` (1) ── (1) `style_dna` *(Core Moat: user vectors)*
- `profiles` (1) ── (N) `wardrobe_items` *(Digital closet)*
- `profiles` (1) ── (N) `outfits` ── (N) `outfit_items` ── (1) `wardrobe_items`
- `profiles` (1) ── (N) `try_on_sessions` *(Tracks AI compute limits)*

## 5. AI Infrastructure Map
* **Intent & Routing:** Google Gemini 1.5 Flash (Cheapest, Fastest)
* **Psychological Styling:** Anthropic Claude 3.5 Sonnet (Highest Empathy, Nuance)
* **Vision / Wardrobe Digestion:** OpenAI GPT-4o Vision (Strict JSON adherence)
* **Try-On Generation:** Replicate / Custom ComfyUI with Flux.1 + ControlNet

## 6. Risk Register
1. **Generative Inference Cost:** Unrestricted Try-Ons will bankrupt the free tier.
2. **Wardrobe Cold Start:** Users will churn if forced to manually upload 50 items.
3. **Database Bottleneck:** `pgvector` queries on the StyleDNA table will lock up Postgres during viral spikes.
4. **Latency:** Try-On composite generation taking >10 seconds destroys the "luxury" feel.
5. **Hallucination:** AI pushing out-of-budget items breaks the brand promise.

## 7. Technical Debt Register
1. **Raw SQL Migrations:** Lack of a modern ORM (Prisma/Drizzle) for type-safety means DB schema drift can break the UI.
2. **Empty AI Gateway:** The `lib/ai/gateway.ts` is currently just an interface. No provider fallback logic exists.
3. **Missing Telemetry:** No logging or tracing (Datadog/Sentry) is configured. We are flying blind.

---

## The Strategic Top 10

### Top 10 Bottlenecks
1. No Global State Manager (Zustand) to cache StyleDNA.
2. No Auth UI (Login/Signup).
3. The Wardrobe Image Ingestion pipeline does not exist.
4. Supabase DB types are not generated.
5. AI Gateway is an empty shell.
6. Rate-limiting (Upstash) is not implemented.
7. Lack of UI primitive components (shadcn/ui).
8. No automated database testing.
9. Try-On API latency constraints.
10. RLS policies must be manually audited.

### Top 10 Opportunities
1. **The B2B Try-On Widget:** Selling our compute to Shopify stores as a monthly SaaS.
2. **Affiliate Routing:** 10% cut on AURA's catalog recommendations.
3. **Email Receipt Scraper:** Fix the cold start by auto-importing user purchases.
4. **Viral Watermarks:** Free Try-On outputs branded with FITORA for TikTok virality.
5. **StyleDNA Data Monetization:** Selling trend velocity data to Zara/H&M.
6. **Voice Interface:** Whisper API makes AURA hands-free and deeply parasocial.
7. **Creator Lookbooks:** Influencers share a single link to let fans try on their exact fit.
8. **Edge Caching Outfit Recs:** If two users are "Minimalist, Warm Undertone", cache and serve the identical Claude output to save $$.
9. **Post-Purchase Upsell:** "You bought this. Here are 3 outfits you can make with it."
10. **Open-Source Fine-Tuning:** Owning our own Flux.1 LORA to escape Replicate's pricing.

### Top 10 Architectural Risks
1. RLS leak exposing user body/measurement data.
2. Unprotected AI API routes causing massive compute theft.
3. Database CPU locking up from un-indexed `pgvector` searches.
4. Next.js Client vs Server Component boundary bleed (leaking env vars).
5. Vendor lock-in with Anthropic.
6. Supabase Realtime WebSocket connection limits during scale.
7. Edge Function 10-second timeout killing the Try-On pipeline.
8. JWT refresh failure locking users out.
9. Vercel bandwidth overages for high-res Try-On images.
10. Prompt injection attacking the AURA system instructions.

---

## Execution Directives

**Immediate Next Step:** The absolute highest ROI task is establishing the Global State and the UI Primitives to unblock the Authentication and Onboarding flow. Without Identity, there is no AI personalization.

1. Install `zustand`, `zod`, `react-hook-form`.
2. Generate Supabase DB Types.
3. Build the `/login` flow and the `useUserStore`.
