# API Map (Blueprint)

**Date:** Sunday, May 31, 2026

*Note: The `app/api/` directory is currently empty. This map dictates how the API MUST be structured to satisfy the Next.js App Router and Edge paradigm.*

## Philosophy: Server Actions vs. API Routes
As dictated by `FITORA_ARCHITECTURE_BIBLE.md`, FITORA should rely primarily on **Server Actions** for internal mutations (e.g., `updateProfile()`, `addToWardrobe()`) to maintain type-safety and avoid network waterfall. 

Traditional **API Routes (`app/api/...`)** should strictly be reserved for Webhooks, External B2B APIs, and Streaming LLM endpoints.

---

## 1. Internal Server Actions (RPCs)
*Location: `lib/actions/`*

### Authentication & User Data
- `updateStyleDNA(data: StyleDNASchema)` -> Updates vector embedding.
- `uploadWardrobeItem(formData: FormData)` -> Uploads to Supabase Storage, extracts metadata via vision model.
- `deleteWardrobeItem(id: string)` -> Soft deletes.

### Core Utility
- `generateTryOn(garmentId: string, photoId: string)` -> Calls AI Gateway, deducts credits, returns signed URL.

---

## 2. API Routes (External & Streaming)
*Location: `app/api/v1/`*

### Webhooks
- `POST /api/v1/webhooks/stripe`
  - **Why:** To upgrade users from Free to Pro or handle B2B usage billing.
  - **Security:** Must verify Stripe signature.
- `POST /api/v1/webhooks/replicate`
  - **Why:** Try-On image generation can take 10+ seconds. Use async webhooks to update the DB and trigger Supabase Realtime when the image is ready, rather than holding the HTTP connection open.

### AI Streaming
- `POST /api/v1/ai/chat`
  - **Why:** The Vercel AI SDK requires a dedicated route to stream `Transfer-Encoding: chunked` responses back to the client for the AURA chat interface.

### B2B Widget API
- `POST /api/v1/widget/try-on`
  - **Why:** For the Enterprise/Growth tier. External brands will ping this to render Try-Ons on their own websites.
  - **Security:** Requires a Bearer token mapped to `business_accounts`.
  - **Cost:** High compute cost. Must strictly implement Upstash Redis rate-limiting here.

## Scalability & Risks
- **Scalability:** By using Edge Functions for the AI streaming and B2B widget, FITORA can scale infinitely without Cold Start latency.
- **Risk:** Unprotected API routes. Every route must validate the Supabase JWT. The B2B widget route must validate API keys. A missing auth check on the Try-On API will drain your API credits overnight.
