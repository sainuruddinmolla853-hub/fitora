# NEXT 30 DAYS EXECUTION PLAN

**Date:** Sunday, May 31, 2026

You have over-architected. It is time to execute. This is your brutal, non-negotiable 30-day sprint to a functional MVP.

## Week 1: Infrastructure & Data Layer
**Goal:** A working Next.js app talking to an authenticated Supabase database.
- [ ] Initialize local Supabase project (`supabase init`).
- [ ] Delete non-MVP migrations (11 through 18). Consolidate core tables (Profiles, StyleDNA, Wardrobe, TryOn).
- [ ] Write `CREATE POLICY` (RLS) statements for all core tables.
- [ ] Install `@supabase/ssr`. Implement `middleware.ts` for auth routing.
- [ ] Build the `/login` and `/signup` UI using Supabase Auth (Email + Google OAuth).
- [ ] **Deliverable:** User can sign up, log in, and be routed to an empty `/dashboard`.

## Week 2: UI Primitives & Onboarding
**Goal:** Capture the StyleDNA.
- [ ] Install `shadcn/ui` components (Button, Input, Form, Card, Toast).
- [ ] Install `zustand` and create `useUserStore`.
- [ ] Build the `/onboarding` multi-step form (React Hook Form + Zod).
- [ ] Collect Body Type, Budget, Style Preferences.
- [ ] Save to `style_dnas` table via Next.js Server Action.
- [ ] **Deliverable:** A beautiful, Framer Motion-animated onboarding flow that generates the user's base identity.

## Week 3: The Digital Wardrobe
**Goal:** Allow users to digitize their closet.
- [ ] Build the `/wardrobe` page UI (Grid of items).
- [ ] Build the upload modal.
- [ ] Implement Supabase Storage upload for images.
- [ ] **AI Integration:** Implement `gpt-4o-mini` (or Gemini Flash) vision to analyze the uploaded image and extract metadata (color, type, fabric). Save to `wardrobe_items`.
- [ ] **Deliverable:** User can upload a photo of a jacket, and the system automatically tags it and saves it.

## Week 4: AURA Chat & Virtual Try-On
**Goal:** The Core Loop.
- [ ] Install `ai` (Vercel AI SDK).
- [ ] Build the `/chat` UI. 
- [ ] Implement `api/chat/route.ts` to stream Anthropic Claude 3.5 Sonnet responses. Inject the user's `style_dnas` and `wardrobe_items` into the system prompt.
- [ ] Build the Try-On UI trigger ("See this outfit on me").
- [ ] Wire the Replicate/Flux API. Send the user's profile image + garment image. Return the composite.
- [ ] **Deliverable:** User asks "What should I wear?", AURA suggests an outfit using their wardrobe, and generates a Try-On image.

## Day 30: Feature Freeze & QA
- Implement Upstash Redis rate limiting on Try-On generations.
- Audit RLS policies.
- **Ship MVP.**
