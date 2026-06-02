# FITORA Day 1 Action Plan

> **For:** Solo Founder  
> **Goal:** Ship the MVP in 14 days, not 6 months  
> **Philosophy:** Ruthless prioritization. Delete > build. Move fast, fix later.

---

## The Brutal Truth

You have 14 days. Not 14 weeks. Not 14 months. 14 days to ship something a user can sign up for, interact with, and say "wow." Every day after Day 14, you are burning runway (money, motivation, or both) without proving product-market fit.

This plan assumes 1 developer (you), 8-10 hours per day, 7 days a week for 2 weeks. If you can only dedicate 4-5 hours per day, extend each sprint to 2-3 days.

---

## The 14-Day Sprint

### Sprint Goal
A user can:
1. Land on the FITORA website
2. See a beautiful landing page
3. Sign up with email + password (via Supabase)
4. Complete a 5-question StyleDNA quiz
5. Arrive at a dashboard with their AI-generated StyleDNA profile
6. Ask the AI Stylist for outfit advice (chat interface)
7. Log out and log back in with their data intact

**Non-goals for this sprint:**
- Try-On image generation (too expensive, too slow, too risky for MVP)
- Wardrobe upload (high friction, low initial conversion)
- Ecommerce / checkout (no products to sell yet)
- Social sharing (no content to share yet)
- Seller portal (no sellers yet)
- Voice assistant (too complex, too niche for MVP)
- Camera intelligence (too complex for MVP)
- Dark mode (light mode only for MVP speed)
- Mobile apps (web only for MVP)

---

## Day 1: Foundation Fix

### Morning (4 hours)
1. **Install Supabase packages** and configure the client
   - `npm install @supabase/supabase-js @supabase/ssr`
   - Create `lib/supabase/client.ts` (browser client)
   - Create `lib/supabase/server.ts` (server client)
   - Create `lib/supabase/middleware.ts` (auth middleware)
   - Update `.env.local` with Supabase URL and anon key

2. **Create `middleware.ts`** at root
   - Protect `/dashboard`, `/chat`, `/profile` routes
   - Redirect unauthenticated users to `/login`
   - Redirect authenticated users away from `/login`

3. **Create `app/auth/callback/route.ts`**
   - Handle OAuth callback
   - Exchange code for session
   - Redirect to `/dashboard`

### Afternoon (4 hours)
4. **Replace the auth page (`app/auth/page.tsx`)**
   - Keep the beautiful visual design (it is the best auth UI you have)
   - Replace the custom JWT logic with Supabase Auth
   - Support: email/password + OAuth (Google, Apple)
   - Remove the "forgot password" flow from MVP (add it post-launch)

5. **Create a shared `ThemeProvider`**
   - Use `next-themes`
   - Wrap the entire app in `app/layout.tsx`
   - Light mode only for MVP (dark mode is Day 7+ if time permits)
   - Delete ALL inline theme logic from every page (this will save 200+ lines per page)

**End of Day 1 Success Criteria:**
- [ ] User can sign up with email/password
- [ ] User can log in
- [ ] User is redirected to `/dashboard` after login
- [ ] User cannot access `/dashboard` without logging in
- [ ] Theme is consistent across all pages without inline logic

---

## Day 2: Shared Infrastructure

### Morning (4 hours)
1. **Create `components/layout/AppShell.tsx`**
   - Shared nav bar (logo + links + user avatar)
   - Shared footer (minimal)
   - Wrap all authenticated pages
   - Only show "Log Out" if the user is authenticated

2. **Create `components/layout/Navbar.tsx`**
   - Logo + "Dashboard" + "Chat" + "Profile" links
   - User avatar dropdown (if auth'd)
   - "Get Started" CTA (if not auth'd)
   - This replaces the 5 different navs currently in the codebase

3. **Create `lib/ai/anthropic.ts`** (real implementation)
   - Replace `.placehold` file
   - Implement `chat()` method
   - Use Anthropic SDK (`@anthropic-ai/sdk`)
   - Store API key in `.env.local`
   - DO NOT build a ModelRouter. Direct API call is fine for MVP.

### Afternoon (4 hours)
4. **Create `lib/store/useUserStore.ts`** (Zustand)
   - Store: `user`, `isLoading`, `error`
   - Actions: `fetchUser()`, `updateUser()`, `logout()`
   - Fetches from Supabase `profiles` table

5. **Create `lib/store/useChatStore.ts`** (Zustand)
   - Store: `messages[]`, `isLoading`
   - Actions: `sendMessage(text)`, `clearChat()`
   - Messages persist to Supabase `ai_conversations`

6. **Apply Supabase RLS policies from migrations**
   - Run `npx supabase db reset` or apply migrations via Supabase CLI
   - Verify tables exist: `profiles`, `style_dna`, `ai_conversations`, `ai_messages`

**End of Day 2 Success Criteria:**
- [ ] Shared nav works on every page
- [ ] Zustand stores are created and working
- [ ] AI client can make a test call to Claude
- [ ] Database tables are created and accessible

---

## Day 3: The AI Stylist (Chat)

### Morning (4 hours)
1. **Create `app/chat/page.tsx`** (the core MVP feature)
   - Simple chat interface (no markdown, just text)
   - Input at bottom, messages above
   - "Send" button
   - Show AI typing state (pulsing dot, not a spinner)

2. **Create `app/api/chat/route.ts`** (API route)
   - POST endpoint
   - Receives: `message`, `userId`
   - Builds prompt with user's StyleDNA context
   - Calls Claude API
   - Returns: `response`, `suggestions` (array of outfit ideas)
   - **Limit:** Max 3 messages per user per day (free tier) to control costs

3. **Create `components/ai/ChatBubble.tsx`**
   - User message: right-aligned, white text
   - AI message: left-aligned, gold accent
   - "Quick Prompts" below input: "What should I wear for a date?", "Style my blazer", "Weekend outfit"

### Afternoon (4 hours)
4. **Create `components/ai/OutfitCard.tsx`**
   - Displays: outfit name, description, confidence score
   - Mock data for now (real AI integration comes after)
   - Action buttons: "Save to Wardrobe" (no-op for MVP), "Ask about this"

5. **Style the chat to feel premium**
   - No generic chat bubble UI
   - Use the glassmorphism from the landing page
   - Use the gold accent (#CA8A04) for AI responses
   - Subtle entrance animation for each message

**End of Day 3 Success Criteria:**
- [ ] User can open `/chat`
- [ ] User can type a message
- [ ] AI responds with a text response
- [ ] AI response is styled with gold accent
- [ ] Response includes a mock outfit card

---

## Day 4: StyleDNA Onboarding

### Morning (4 hours)
1. **Create `app/onboarding/page.tsx`**
   - 5-question visual quiz (not 15, not 3 — FIVE)
   - Questions:
     1. **Color:** "Which color makes you feel most confident?" (show 6 color swatches)
     2. **Style:** "Pick your vibe" (show 6 style archetype images)
     3. **Occasion:** "What do you dress up for most?" (work, dates, weekends, travel)
     4. **Budget:** "What's your monthly fashion budget?" (slide bar)
     5. **Body:** "What's your body type?" (show silhouettes, optional skip)
   - Each question is a full-screen card with beautiful visuals
   - Progress bar at top (not a generic stepper, but a cinematic "journey" bar)

2. **After quiz, show StyleDNA result**
   - "Your StyleDNA: [Name]"
   - Animated pie chart showing color distribution
   - "AI Confidence: 94%"
   - 3 outfit suggestions based on the quiz answers

### Afternoon (4 hours)
3. **Save StyleDNA to Supabase**
   - `profiles` table: update with quiz results
   - `style_dna` table: create row with full analysis
   - The "analysis" is just the raw answers + a generated personality label ("Warm Minimalist", "Bold Classic", etc.)

4. **Wire onboarding into auth flow**
   - After signup → redirect to `/onboarding`
   - After onboarding → redirect to `/dashboard`
   - If user already has StyleDNA, skip onboarding

**End of Day 4 Success Criteria:**
- [ ] New user is redirected to onboarding after signup
- [ ] User sees 5 beautiful, full-screen quiz questions
- [ ] User sees a StyleDNA result page after completing the quiz
- [ ] StyleDNA data is saved to Supabase

---

## Day 5: The User Dashboard

### Morning (4 hours)
1. **DELETE the current `app/dashboard/page.tsx`**
   - It is a seller analytics dashboard. Not the user dashboard.
   - We are building the USER dashboard today.

2. **Create the NEW `app/dashboard/page.tsx`**
   - Hero section: "Good morning, [Name]" + today's outfit suggestion from AI
   - Section 1: "Your StyleDNA" (mini profile card with color palette)
   - Section 2: "AI Stylist Picks" (3 outfit cards, generated from StyleDNA)
   - Section 3: "Ask Your Stylist" (CTA to `/chat`)
   - Section 4: "Daily Style Tip" (1-sentence AI-generated tip, cached for 24h)
   - NO KPIs. NO data tables. NO charts.

### Afternoon (4 hours)
3. **Create `components/dashboard/OutfitCard.tsx`**
   - Beautiful card with outfit image, name, confidence score
   - "Ask about this" button → links to chat with pre-filled prompt
   - Uses the glassmorphism from the landing page

4. **Create `components/dashboard/StyleDNACard.tsx`**
   - Mini profile showing: name, dominant palette (swatches), style label
   - "Edit StyleDNA" link (uses the quiz page, pre-populated)

5. **Add "Share to X" button on dashboard**
   - This is the social MVP (Entry 21 revised)
   - Generates a pre-filled tweet: "My FITORA StyleDNA is [Label]. What's yours? [link]"

**End of Day 5 Success Criteria:**
- [ ] Dashboard shows personalized content based on StyleDNA
- [ ] Dashboard has a clear CTA to chat with AI
- [ ] Dashboard has outfit suggestions
- [ ] Dashboard has a share button

---

## Day 6: Polish & Bug Fix

### Morning (4 hours)
1. **Fix ALL console errors and warnings**
   - Missing `key` props
   - TypeScript errors (`any` types)
   - Unused imports
   - Build warnings (`next build`)

2. **Fix the Try-On page**
   - It is not MVP critical, but it exists and is broken
   - Hardcode 6 products (use the same 6 as in the quiz)
   - Show a "Coming soon" overlay on the result area
   - Keep the UI so it feels like a feature is loading

3. **Fix the Profile page**
   - Connect it to real Supabase data
   - Remove hardcoded `defaultUser`
   - Show real user info from `profiles` table
   - Remove "Billing" and "Security" sections (not MVP)
   - Keep only: General (name, avatar) + Settings (language, theme)

### Afternoon (4 hours)
4. **Performance pass**
   - Replace all `<img>` tags with `next/image`
   - Add `loading="lazy"` where appropriate
   - Remove all inline CSS gradient strings longer than 1 line (extract to CSS classes)
   - Run `next build` and fix all errors

5. **Mobile responsiveness pass**
   - Test every page on mobile width (375px)
   - Fix overflow, text size, button sizes
   - The chat input should be thumb-friendly on mobile
   - The quiz should be swipeable on mobile

**End of Day 6 Success Criteria:**
- [ ] `next build` completes with 0 errors
- [ ] No React warnings in console
- [ ] Every page is usable on mobile
- [ ] Profile shows real data

---

## Day 7: Halfway Review & AI Prompt Engineering

### Morning (4 hours)
1. **Build AI prompts for the Stylist**
   - Create `lib/ai/prompts/stylist.md`
   - Prompt includes: user StyleDNA, current weather (hardcoded for now), date
   - The AI outputs: outfit suggestion text + 2-3 outfit names
   - Test 10 prompts manually and iterate on quality

2. **Build AI prompts for the StyleDNA label**
   - Create `lib/ai/prompts/style-dna.md`
   - Input: quiz answers
   - Output: personality label (e.g., "Warm Minimalist"), dominant color (hex), 3 outfit archetypes

### Afternoon (4 hours)
3. **Test the entire user journey manually**
   - Sign up → Onboarding → Dashboard → Chat → Logout → Login
   - Note every friction point, every confusing moment, every bug
   - This is NOT a code review. This is a user experience review.

4. **Write down all bugs and prioritize them**
   - P0 (must fix before shipping): Critical flows broken, app crashes
   - P1 (fix before launch): UX friction, confusing copy, visual glitches
   - P2 (fix after launch): Nice-to-haves, performance

5. **Update `FITORA_BUILD_STATUS.md`**
   - Mark completed features
   - Adjust upcoming features based on reality

**End of Day 7 Success Criteria:**
- [ ] AI prompts are generating good-quality responses
- [ ] User journey test is complete
- [ ] Bug list is documented and prioritized

---

## Day 8: Bug Fixing & Edge Cases

### Morning (4 hours)
1. **Fix all P0 bugs** (from Day 7 testing)
   - Auth redirect loops
   - Chat crashes
   - Onboarding quiz edge cases (skip button, back button, last question)
   - Dashboard data not loading

2. **Add error boundaries**
   - Create `app/error.tsx` (global error boundary)
   - Create `app/dashboard/error.tsx` (dashboard-specific error boundary)
   - Show a "Something went wrong" screen, not a blank page

### Afternoon (4 hours)
3. **Add loading states**
   - Onboarding: skeleton cards for quiz questions
   - Dashboard: skeleton cards for outfit suggestions
   - Chat: typing animation for AI (not a spinner)
   - Profile: skeleton for user data while loading

4. **Add toast notifications**
   - For: successful save, login, logout, error messages
   - Use a simple toast library (e.g., `sonner`) or build a simple one
   - Do NOT build a custom toast component from scratch

**End of Day 8 Success Criteria:**
- [ ] All P0 bugs are fixed
- [ ] Error boundaries are in place
- [ ] Loading states exist on every async page
- [ ] Toast notifications work for key actions

---

## Day 9: Copy, Content & Micro-Interactions

### Morning (4 hours)
1. **Write final copy for every page**
   - Landing page: 1 pass (it is already good)
   - Onboarding: quiz questions, result page copy, CTA text
   - Dashboard: welcome text, empty states, error messages
   - Chat: quick prompt suggestions, placeholder text, error messages
   - Profile: form labels, empty states, success/error messages

2. **Add micro-interactions**
   - Button hover effects (already good, keep them)
   - Card entrance animations (stagger, fade-in)
   - Form field focus states
   - Success checkmark animation after onboarding

### Afternoon (4 hours)
3. **Add empty states**
   - Dashboard (first visit): "Welcome to FITORA. Here's your first outfit idea..."
   - Chat (no messages): Suggested prompts
   - Profile (no avatar): Default avatar with "Upload" CTA

4. **Add 404 page** (already exists but is basic)
   - Make it on-brand: "This page doesn't exist, but your style does."
   - CTA: "Back to Dashboard"

**End of Day 9 Success Criteria:**
- [ ] All copy is finalized and on-brand
- [ ] Empty states exist on every page that needs them
- [ ] Micro-interactions feel smooth and premium

---

## Day 10: Environment, Domain & Deploy

### Morning (4 hours)
1. **Set up production environment variables**
   - Supabase production project
   - Anthropic API key (real, not test)
   - Vercel project
   - Domain: `fitora.com` or `fitora.ai` (get it if you don't have it)

2. **Deploy to Vercel**
   - `vercel --prod`
   - Fix build errors
   - Test every page on the production URL
   - Test auth flow on production

### Afternoon (4 hours)
3. **Set up analytics (minimal)**
   - Google Analytics 4 (free, 1-line of code)
   - Track: page views, signups, onboarding completion, chat messages
   - Do NOT build a custom analytics dashboard for MVP

4. **Set up error tracking (minimal)**
   - Sentry (free tier)
   - Catch production errors
   - 1-line of integration

5. **Test on multiple devices**
   - Desktop (Chrome, Safari)
   - Mobile (iOS Safari, Android Chrome)
   - Tablet (iPad)

**End of Day 10 Success Criteria:**
- [ ] App is deployed to production
- [ ] Auth works on production
- [ ] Analytics is tracking page views
- [ ] App works on mobile Safari and Chrome

---

## Day 11-12: Beta Test With 5 Friends

### Strategy
Send the app to 5 friends who are NOT technical. Tell them:
- "Sign up and tell me what you think."
- Do NOT tell them what buttons to click. Let them figure it out.
- Do NOT help them if they get stuck. Watch them struggle (painful but necessary).

### What to Track
1. Did they finish onboarding? If not, where did they drop off?
2. Did they chat with the AI? If not, why not?
3. Did they understand what FITORA is for? Ask them to explain it back to you.
4. What confused them?
5. What did they love?
6. Would they use this again? Would they pay for it?

### What NOT to Track
- Performance metrics (you already know it is fast enough for 5 users)
- SEO (you have no traffic yet)
- Revenue (you have no payment system yet)
- Conversion funnel (you have no traffic yet)

---

## Day 13: Incorporate Beta Feedback

### Morning (4 hours)
1. **Analyze feedback from the 5 beta users**
   - Group feedback into themes
   - Prioritize by frequency (if 3/5 users had the same problem, it is P0)

2. **Fix the top 5 most common issues**
   - Usually: confusing onboarding, unclear CTA, too many questions, AI responses too generic
   - Be ruthless. Delete features, do not add them.

### Afternoon (4 hours)
3. **Fix the top 3 UI/UX issues**
   - Usually: text too small on mobile, button not obvious, form validation unclear

4. **Polish the "wow" moments**
   - The StyleDNA result page: make it more shareable, more visual
   - The AI chat first response: make it feel personalized, not generic
   - The dashboard first visit: make the user feel understood

**End of Day 13 Success Criteria:**
- [ ] Top 5 issues from beta are fixed
- [ ] The "wow" moments are polished
- [ ] `next build` passes

---

## Day 14: Ship Day

### Morning (4 hours)
1. **Final QA pass**
   - Sign up, onboard, chat, dashboard, profile, logout
   - Check every page on mobile
   - Check all copy is correct
   - Check all links work
   - Check no console errors

2. **Write the launch post**
   - "FITORA is now live. Your personal AI fashion stylist."
   - Show the StyleDNA quiz, the chat, and the outfit suggestions
   - CTA: "Try it free"
   - Post on: Twitter/X, LinkedIn, IndieHackers, Reddit (r/sidehustle, r/startups)

3. **Prepare the "show HN" post**
   - Write a Hacker News "Show HN" post
   - Be honest: "I built an AI fashion stylist in 2 weeks. Here's what I learned."
   - Include screenshots of the app, not just the landing page

### Afternoon (4 hours)
4. **Launch** (12:00 PM EST is optimal for US + EU audience)
   - Post on Hacker News
   - Post on Twitter/X
   - Post on LinkedIn
   - Post on relevant subreddits
   - Send to your personal network (email, WhatsApp, etc.)

5. **Monitor for 4 hours**
   - Watch Sentry for errors
   - Watch Vercel analytics for traffic
   - Respond to comments, feedback, and questions in real-time

6. **Celebrate**
   - You shipped in 14 days.
   - You are now a founder with a live product and real user feedback.
   - This is infinitely more valuable than 6 more months of "perfecting" the app.

---

## The "Do NOT Do" List

### Never Do These (Even If Tempted)
1. **Do NOT add Try-On image generation.** It is too slow, too expensive, and not MVP-critical. The AI text stylist is enough.
2. **Do NOT add ecommerce.** You have no products, no inventory, no payments. The AI Stylist is the product.
3. **Do NOT add social features.** Likes, follows, feeds — all post-MVP.
4. **Do NOT add dark mode.** Light mode only. Dark mode is a nice-to-have that costs days.
5. **Do NOT add voice assistant.** Voice is niche. Text chat is the 90% use case.
6. **Do NOT add camera intelligence.** Way too complex for MVP. It is a Phase 2 feature.
7. **Do NOT add seller portal.** You have no sellers. Build for consumers first.
8. **Do NOT build a custom analytics dashboard.** Use Google Analytics. Build your own later.
9. **Do NOT add forgot password.** Tell users to email you. Build it later.
10. **Do NOT add email notifications.** You have no users to notify yet. Build it when you have 100 users.
11. **Do NOT add referral program.** You have no product to refer yet. Build it when you have 500 users.
12. **Do NOT build a knowledge base / help center.** A simple FAQ page is enough.
13. **Do NOT add multi-language support.** English only for MVP.
14. **Do NOT add real-time chat (WebSockets).** Simple polling is enough for 100 users.
15. **Do NOT add rate limiting.** You have no users to rate limit. If a spammer shows up, you will handle it manually.

---

## The Solo Founder's Priority Matrix

| Priority | Action | Time | Value |
|----------|--------|------|-------|
| P0 | Fix auth (Supabase) | 1 day | Users cannot sign up without this |
| P0 | Fix theme (shared provider) | 0.5 day | Required for all pages to look consistent |
| P0 | Create shared layout | 0.5 day | Saves 200+ lines of duplicated code per page |
| P0 | StyleDNA onboarding quiz | 1 day | The "aha" moment for new users |
| P0 | AI Chat (Stylist) | 2 days | The core product value |
| P0 | User dashboard | 1 day | Where users spend 80% of their time |
| P0 | Deploy to production | 1 day | Ship it |
| P1 | Beta testing | 2 days | Validate the product |
| P1 | Incorporate feedback | 1 day | Make it good enough to keep users |
| P2 | Try-On page (UI only) | After MVP | Visual only, no backend yet |
| P2 | Profile polish | After MVP | Nice to have |
| P2 | Dark mode | After MVP | Nice to have |
| P2 | Mobile app | Phase 2 | Completely separate project |

---

## Daily Standup Questions (For Yourself)

Every morning, answer these 3 questions:

1. **What is the #1 risk to shipping on Day 14?**
   - If the answer is "nothing", you are not thinking hard enough.
   - The risk is usually: a bug, a missing feature, or a scope creep temptation.

2. **What can I delete today to make the product better?**
   - Features, pages, settings, options.
   - Less is more. Always.

3. **What would I show a user tomorrow if they asked for a demo?**
   - If the answer is "nothing yet", you need to prioritize differently.
   - The goal is to always have a working demo, even if incomplete.

---

## End of 14 Days: Success Criteria

- [ ] User can sign up with email + password
- [ ] User completes a 5-question StyleDNA quiz
- [ ] User sees a personalized dashboard with their StyleDNA
- [ ] User can chat with the AI Stylist and get outfit advice
- [ ] User can log out and back in with data intact
- [ ] App is deployed to a production URL
- [ ] App has been tested by 5 real users
- [ ] You have real user feedback (not just "looks good")

**If all of the above is true, you have a startup.**

---

## After Day 14: The Next 30 Days

| Week | Focus |
|------|-------|
| Week 3 | Fix bugs from real users. Polish UX based on feedback. Add Try-On UI (no backend). |
| Week 4 | Add Stripe for Pro plan. Add basic ecommerce (affiliate links to Amazon/Zara). |
| Week 5-6 | Add wardrobe upload. Connect Try-On to Runway API. |
| Week 7-8 | Add social sharing (share outfit to Instagram/Twitter). |

## After 30 Days: The Next 90 Days

| Month | Focus |
|-------|-------|
| Month 2 | Mobile app (React Native). Seller portal. |
| Month 3 | Recommendation engine. Partnerships with brands. Fundraise. |

---

## Final Word

**You do not have 6 months. You have 14 days.**

Every day you do not ship is a day your competitor does.

Every feature you add is a feature you cannot delete.

Every line of code you write is a line of code you must maintain.

**Delete more than you build. Ship faster than you think is possible. Talk to users every single day.**

This is how billion-dollar startups are born. Not from perfect code. From imperfect products in the hands of real people.

Now go ship it.
