# FITORA Day 1 Action Plan — Solo Founder Edition

> **For:** 1 developer, 8-10 hours/day
> **Goal:** Fix the build. Ship a working login + dashboard in 3 days.
> **Philosophy:** Ruthless. Delete > build. Move fast or die trying.

---

## The Uncomfortable Truth

You have **a beautiful landing page that nobody can see** because `app/page.tsx` is empty. You have **19 database migrations that nobody queries**. You have **a prettier auth form that submits to `/api/auth/login` which does not exist**.

This codebase is a **paper tiger** — looks impressive in the folder tree, does nothing in production.

Here's the 3-day emergency plan to get from "doesn't build" to "users can sign up and see their dashboard."

---

## Day 1: Unblock Everything (8 hours)

> Without this day, nothing else matters.

### Hour 1: Fix the Build (30 min)

1. **Delete `app/page.tsx`** — it is 0 bytes and breaks the entire app.
2. **Move `app/(marketing)/page.tsx` → `app/page.tsx`** (or re-export from root)
3. Run `npm run build`. It should succeed now.
4. If it doesn't, read the error and fix it. Do not leave until `next build` passes.

### Hour 2-3: Supabase Auth (2 hours)

1. Install: `npm install @supabase/supabase-js @supabase/ssr`
2. Create:
   - `lib/supabase/client.ts` (browser client)
   - `lib/supabase/server.ts` (server client)
   - `middleware.ts` (route protection)
3. **Use Supabase Auth for everything.** Delete your custom JWT logic. All of it.
   - The `localStorage.setItem('fitora_token', ...)` pattern is a security hole.
   - Supabase handles tokens, refresh, and cookies for you.
4. Update `app/auth/page.tsx` — keep the beautiful UI, replace the submit logic with `supabase.auth.signUp/ signInWithPassword`
5. Add `/app/auth/callback/route.ts` for OAuth

### Hour 4-5: Shared Layout (2 hours)

1. Create `app/(app)/layout.tsx` — wraps all authenticated pages
2. Create `components/layout/Navbar.tsx` — single source of truth for nav
3. Create `components/ui/ThemeProvider.tsx` — use `next-themes`
4. **Delete all inline theme logic from every page.** All of it. This is ~500 lines of duplicated debt.
5. Consolidate all nav links into the shared `Navbar` component

### Hour 6-7: New Dashboard (2 hours)

1. **Delete the current `app/dashboard/page.tsx`** — it is a seller analytics panel, not a user dashboard.
2. Build a new user dashboard:
   - "Good morning, [Name]"
   - AI outfit suggestion card
   - "Ask your Stylist" CTA → `/stylist`
   - "Your StyleDNA" mini-card
   - Empty state: "Take the quiz to unlock your AI stylist"

### Hour 8: Polish + Build

1. Fix all lint warnings
2. Run `next build` — it must pass
3. Verify:
   - `/` → Landing page renders
   - `/auth` → Can sign up with email
   - `/dashboard` → Redirects to `/auth` if not logged in
   - `/login`, `/signup` → Re-export `/auth`
   - Theme is consistent across all pages

**End of Day 1:** App builds. Users can sign up. Dashboard exists. Theme is consistent.

---

## Day 2: Database + StyleDNA Onboarding (8 hours)

### Hour 1-2: Connect to Supabase (2 hours)

1. Generate Supabase TypeScript types: `npx supabase gen types`
2. Read from `profiles` table in `/dashboard`
3. Create `lib/db/queries.ts` — simple typed queries
4. Make the dashboard display the real user's name from the database

### Hour 3-5: StyleDNA Onboarding Quiz (3 hours)

1. Create `app/onboarding/page.tsx`
   - 5-question quiz (color, style, occasion, budget, body type)
   - Each question is a full-screen card
   - Progress bar at top
2. Save answers to `profiles.style_preferences` (JSONB)
3. On completion, generate a simple label: "Warm Minimalist", "Bold Classic", etc.
4. Redirect to `/dashboard` after quiz

### Hour 6-7: User Dashboard (2 hours)

1. Dashboard fetches user's StyleDNA from database
2. Shows personalized greeting: "Good morning, [Name]. Your StyleDNA: [Label]"
3. Shows 3 outfit suggestions (hardcoded per StyleDNA label for now)
4. "Retake Quiz" and "Chat with Stylist" CTAs

### Hour 8: Polish + Build

1. Connect onboarding to auth flow: after signup → `/onboarding`
2. Skip onboarding if already completed
3. Run `next build`
4. Test full user journey: Signup → Onboarding → Dashboard

**End of Day 2:** Users can complete a quiz and see personalized dashboard content.

---

## Day 3: AI Stylist Chat (8 hours)

### Hour 1-2: Stylist Chat UI (2 hours)

1. Build `app/stylist/page.tsx` — chat interface
2. Reuse the existing chat layout, but connect it to a real AI
3. Create `components/ai/ChatBubble.tsx`
4. Add quick prompts: "What should I wear tonight?", "Style my blazer"

### Hour 2-4: AI API Route (2 hours)

1. Create `app/api/chat/route.ts` — POST endpoint
2. Use Anthropic SDK (you already have `@anthropic-ai/sdk` in the code)
3. Build prompt:
   - User's StyleDNA label
   - User's color preferences
   - Season/temp info
4. Return: `{ response: string, suggestions: string[] }`
5. Store messages in `ai_conversations` table (optional, fetch later)

### Hour 5: Integrate (1 hour)

1. Hook up the chat UI to the real API route
2. Show AI typing state
3. Persist conversation in React state (useContext or Zustand)
4. Add a "Clear chat" button

### Hour 6-7: Polish (2 hours)

1. Test all user journeys end-to-end
2. Fix obvious bugs
3. Make the AI feel personal (include user name, StyleDNA label in prompt)
4. Add mobile responsiveness to chat

### Hour 8: Deploy (1 hour)

1. Set `NODE_ENV=production`
2. Configure Vercel environment variables (Supabase, Anthropic)
3. `vercel --prod`
4. Test the live site

**End of Day 3:** Working AI fashion stylist. Users can ask questions and get personalized fashion advice.

---

## What to Delete (Not Just "Not Build")

| Item | Why |
|------|-----|
| `app/dashboard/page.tsx` (current) | Wrong content entirely — seller analytics |
| `app/page.tsx` (empty) | Breaks the build |
| Custom JWT auth in `app/auth/page.tsx` | Security vulnerability, Supabase is better |
| `localStorage.setItem('fitora_token', ...)` | All of it. Every file |
| Inline theme CSS in every page | ~500 lines of duplicated code |
| `.placehold` files in `lib/ai/providers/` | Stop pretending they exist |
| Hardcoded stats ("10,000+ outfits analyzed") | Replace with real or remove |
| Dashboard KPI cards | Wrong audience |
| `/api/` calls in every page | They don't exist |

---

## What to Keep (Don't Touch These)

| Item | Why |
|------|-----|
| `app/(marketing)/page.tsx` | The best code in the repo |
| `components/marketing/*` | Beautiful, effective, on-brand |
| `app/globals.css` | Well-structured design tokens |
| `lib/utils.ts` (`cn()`) | Correct, useful |
| `supabase/migrations/` | Good schema, just apply it |
| Route groups in `app/` | Correct Next.js pattern |
| `lib/ai/gateway.ts` types | Good contract, implement it |

---

## The Solo Founder Survival Rules

1. **If it doesn't build, nothing else matters.** Fix the build first. Always.
2. **One shared layout, not ten.** Every page must use the same Navbar and ThemeProvider.
3. **Auth is Supabase or nothing.** Your custom auth is less secure than not having auth at all.
4. **Hardcoded data is a lie.** If you show fake numbers, users will feel it. Use real data or show nothing.
5. **Delete the seller dashboard.** A user who signs up to get fashion advice does not want to see "Rs 528,000 revenue."
6. **Ship the AI chat.** It is the core value proposition. Everything else is scaffolding.
7. **Don't add features.** Remove them. The app is too big already.

---

## Success Criteria for End of Day 3

- [ ] `next build` passes with 0 errors
- [ ] `/` → Beautiful landing page
- [ ] `/auth` → Sign up with email works (Supabase)
- [ ] `/onboarding` → 5-question quiz works, saves to DB
- [ ] `/dashboard` → Shows personalized content based on quiz
- [ ] `/stylist` → Chat with AI works, uses user's StyleDNA in prompt
- [ ] Theme is consistent across all pages (no flicker, no inline CSS)
- [ ] App is live on a production URL
- [ ] App compiles, runs, and has no console errors

**If all of the above is true: you have a startup. Not a codebase. A startup.**
