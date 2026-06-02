# FITORA Codebase Audit

> **Auditor:** Elite Startup CTO  
> **Date:** 2026-05-24  
> **Mandate:** Brutal honesty. No sugar-coating. Every weakness exposed.

---

## Overall Score: 47 / 100

| Category | Score | Grade |
|----------|-------|-------|
| 1. Folder Structure | 6/10 | C |
| 2. Architecture Quality | 3/10 | D |
| 3. UI Quality | 8/10 | B+ |
| 4. Scalability | 3/10 | D |
| 5. Premium Feel | 7/10 | B |
| 6. UX Quality | 5/10 | C |
| 7. Landing Page | 9/10 | A |
| 8. Code Quality | 4/10 | D |
| 9. Reusability | 3/10 | D |
| 10. Technical Debt | 3/10 | D |
| 11. Missing Systems | 2/10 | F |
| 12. Broken Navigation | 5/10 | C |
| 13. Missing Auth Logic | 2/10 | F |
| 14. Dashboard Readiness | 2/10 | F |
| 15. Database Readiness | 2/10 | F |

---

## 1. Folder Structure (6/10)

### What Is Good
- Next.js 15 App Router with route groups: `(marketing)`, `(app)`, `(auth)`, `(partner)` — correct pattern.
- Components follow a rough atomic design: `ui/`, `molecules/`, `organisms/`, `layout/` — good separation.
- `lib/` directory for business logic, hooks, stores, types, utils — standard and correct.
- Marketing components (`Hero`, `Features`, `CTA`, `PricingPreview`) are well-separated.

### What Is Bad
- **No `middleware.ts`** for route protection. The most critical file for auth-gated routes is entirely absent.
- **No `lib/supabase/` directory.** Despite the entire architecture bible declaring Supabase as the sole backend, there is zero Supabase client configuration.
- **No `lib/ai/` implementations.** Only `.placehold` files exist. The AI gateway (`lib/ai/gateway.ts`) defines interfaces but has zero working implementation.
- **Components are shallow.** There is no `components/layout/AppShell.tsx` or shared layout context. Every page re-implements its own nav.

**Verdict:** The skeleton is correct, but the organs are missing.

---

## 2. Architecture Quality (3/10)

### What Is Bad
- **Authentication is DIY localStorage JWT.** Despite the architecture bible declaring "Supabase Auth with httpOnly cookies," the auth page stores tokens in `localStorage`: `localStorage.setItem('fitora_token', token)`. This is a **security vulnerability** and directly contradicts Entry 2 of the Decision Log.
- **No middleware for route protection.** Users can access `/dashboard` without logging in. There is no `middleware.ts` to redirect unauthenticated users.
- **No shared layout component.** Every page (Dashboard, Try-On, Profile, Pricing, Auth) re-implements its own sticky nav, theme toggle, and footer logic. This is 300+ lines of duplicated code per page.
- **Theme logic is massively duplicated.** Every page has a `useMemo` block that returns an object with `page`, `card`, `muted`, `ghost` CSS classes. This is a textbook violation of DRY. If the design system changes, every page breaks independently.
- **No API route structure.** There are no actual API route implementations. `app/api/` is empty. The frontend calls `/api/try-on`, `/api/auth/login`, `/api/analytics/brand` — none of which exist.

### What Is Good
- The AI gateway interface (`lib/ai/gateway.ts`) is well-designed with proper TypeScript types.

**Verdict:** The architecture exists on paper (the bible) but not in the codebase. The gap between design and implementation is a canyon.

---

## 3. UI Quality (8/10)

### What Is Good
- The marketing landing page (`app/(marketing)/page.tsx`) is genuinely well-designed. It uses Framer Motion, has good visual hierarchy, and feels premium.
- The CTA component has a beautiful glassmorphism card with ambient lighting.
- The pricing preview uses proper motion with staggered delays.
- The hero has a phone mockup with a CSS scanning animation — creative and on-brand.

### What Is Bad
- **Accessibility is ignored.** No `aria-label` on the feature cards. No `alt` text on product images in Try-On. Form inputs in Profile lack proper labeling in some sections.
- **Color contrast is questionable** in some areas. The `text-muted` color (`#78716C` on `#0C0A09` background) may not pass WCAG AA for small text.
- **No loading skeletons** for the AI Stylist or Chat pages (which do not exist yet, but the infrastructure is missing).

**Verdict:** The landing page is A-grade. The rest of the app is B- at best. The gap between marketing and app quality is jarring.

---

## 4. Scalability (3/10)

### What Is Bad
- **No caching layer.** No Redis, no Next.js `unstable_cache`, no `react-query` / TanStack Query. Every page refetches data on every render.
- **No rate limiting.** The AI gateway does not exist, but even if it did, there is no rate limiting on any API route.
- **No connection pooling.** Supabase is not even configured, so connection pooling is a non-starter.
- **No error tracking.** No Sentry, no LogRocket, no custom error logger.
- **No monitoring.** No health checks, no uptime monitoring, no alert system.
- **Images are not optimized.** The Try-On page loads full-resolution Unsplash images directly via `<img>` tags, not `next/image`. This will destroy performance.
- **Client-side everything.** Pages like `dashboard/page.tsx`, `tryon/page.tsx`, `profile/page.tsx`, and `auth/page.tsx` all have `'use client'` at the top. This defeats the purpose of Next.js 15 App Router. Server Components are the default; Client Components should be the exception.

**Verdict:** This architecture will collapse under 100 concurrent users, let alone 100M.

---

## 5. Premium Feel (7/10)

### What Is Good
- The marketing page genuinely feels premium. The glassmorphism, the typography (`Playfair Display` + `Inter`), the motion, and the dark theme all work together.
- The color scheme (`#CA8A04` gold on dark backgrounds) is sophisticated and on-brand.
- The phone mockup in the hero is a nice touch.

### What Is Bad
- **The Try-On page feels like a different product.** It uses a blue/purple/violet color scheme (`violet-300`, `indigo-400`) that clashes with the warm gold brand identity of the landing page. This is a classic "design drift" problem.
- **The Dashboard feels like a generic SaaS admin panel.** It has KPI cards, bar charts, and a data table — none of which scream "fashion intelligence." It looks like it was copied from a Stripe dashboard template.
- **The Profile page feels like a settings page from any generic app.** There is no FITORA personality in the Profile. It could be from any SaaS product.

**Verdict:** The landing page is luxury. The app is generic. The dissonance will confuse users.

---

## 6. UX Quality (5/10)

### What Is Bad
- **The Dashboard is the wrong dashboard.** It shows seller analytics (try-ons, conversion rate, revenue) instead of the user's AI feed and outfit recommendations. A user who logs in for the first time and sees KPIs and data tables will be confused. This is the #1 UX failure.
- **No onboarding flow.** There is no StyleDNA quiz. The onboarding page (`app/(auth)/onboarding/page.tsx`) does not exist. The user is dumped into a dashboard with no guidance.
- **The navigation is inconsistent.** The landing page has one nav. The Try-On page has a different nav. The Profile page has another nav. Each nav has a different set of links.
- **Theme toggle is per-page, not global.** Switching themes on one page does not persist across the app via a shared context. The `localStorage` check is on every page, but there is no `ThemeProvider` context, so the theme can flicker on page transitions.
- **No AI chat interface.** The core "aha" moment (talking to the AI Stylist) is missing entirely. There is no chat UI, no outfit cards, no try-on preview modal.
- **No empty states.** The wardrobe page does not exist. The outfits page does not exist. The saved items page does not exist.

**Verdict:** The user journey is broken. From landing page → signup → dashboard, the user has no idea what to do next.

---

## 7. Landing Page (9/10)

### What Is Good
- This is the strongest part of the entire codebase.
- The hero has strong copy, good CTA placement, and a compelling visual (phone mockup).
- The features section uses motion effectively (staggered entrance).
- The pricing preview is clean and well-structured.
- The CTA section has a beautiful glassmorphism card with ambient glow.
- The footer is minimal and appropriate.

### What Could Be Better
- The social proof section ("10,000+ outfits analyzed") is hardcoded. It should be dynamically updated or removed until real numbers exist.
- The nav links on the landing page (`#features`, `#technology`, `#pricing`) work, but the page does not have a `#technology` section.

**Verdict:** The landing page is MVP-ready. It is the only page that should be live right now.

---

## 8. Code Quality (4/10)

### What Is Bad
- **Massive inline CSS duplication.** The `palette` or `themeTokens` or `pageTone` `useMemo` blocks are duplicated in Dashboard, Try-On, Profile, Pricing, and Auth pages. This is hundreds of lines of identical CSS-in-JS code. If the design system changes, this will be a nightmare to update.
- **No shared layout component.** Every page has its own `<nav>` and `<footer>`.
- **No type safety on API responses.** The Try-On page does `await response.json()` without zod validation. The Profile page does `await response.json().catch(() => ({}))` — this means a malformed response will silently fail.
- **No error boundaries.** A single runtime error will crash the entire app.
- **`'use client'` on every page.** The App Router is being used as if it were the Pages Router. Server Components are the default. Client Components should be the explicit exception.
- **Raw SVG icons inline.** Every page has inline SVG icons for sun/moon. These should be from `lucide-react` or a shared icon component.
- **Raw `<img>` tags instead of `<Image>` from `next/image`.** `tryon/page.tsx` and `auth/page.tsx` both use raw `<img>` tags.
- **Hardcoded product data.** The Try-On page has a `PRODUCTS` array with 4 hardcoded items. This is not a real product catalog.
- **Hardcoded fallback data in Dashboard.** The dashboard shows `12450` try-ons, `3890` users, and `Rs 528000` revenue as fallback data. This makes the page look fake.

### What Is Good
- TypeScript is used consistently with `strict` mode (confirmed in `tsconfig.json`).
- The `cn()` utility from `clsx` + `tailwind-merge` is correctly implemented.

**Verdict:** The code works but is not production-grade. It would not pass a code review at any real startup.

---

## 9. Reusability (3/10)

### What Is Bad
- **Theme system is not reusable.** There is no `ThemeProvider` or `useTheme()` hook. Every page re-implements theme logic.
- **No shared layout component.** No `AppShell`, no `AppLayout`, no shared nav/footer.
- **No shared card component.** The "glass-panel" card is styled inline in every page. If the border radius changes, every page needs updating.
- **No shared form components.** Inputs, buttons, and selects are styled inline in every page.
- **No shared API client.** Every page calls `fetch()` directly with inline headers.

### What Is Good
- `components/ui/` exists (from shadcn/ui) but is barely used in the app pages.

**Verdict:** The codebase is not reusable. It is a collection of copy-pasted page files.

---

## 10. Technical Debt (3/10)

### Critical Debt
1. **localStorage auth tokens.** This is a security debt that must be paid immediately.
2. **Theme logic duplication.** 5 pages × ~30 lines of duplicated theme logic = 150 lines of debt.
3. **No shared layout.** Every page has ~40 lines of nav code duplicated.
4. **Hardcoded data everywhere.** Products, analytics, user data — all hardcoded.
5. **No error handling.** Silent failures everywhere via `.catch(() => ({}))`.
6. **Placehold files.** 4 `.placehold` files in `lib/ai/providers/` — these are not implementations.

### Debt That Will Kill Velocity
- Every page needs to be rewritten to use a shared layout.
- Every page needs to be rewritten to use a shared theme provider.
- Every API call needs zod validation.
- Every inline CSS block needs to be extracted to the design system.

**Verdict:** Technical debt is so high that adding a new feature is slower than rewriting the feature from scratch.

---

## 11. Missing Systems (2/10)

### What Is Missing
| System | Status | Impact |
|--------|--------|--------|
| Supabase client | Missing | Cannot connect to database |
| Supabase Auth | Missing | Custom JWT auth (broken) |
| AI Stylist | Missing | No chat interface, no outfit recommendations |
| AI Try-On API | Missing | `/api/try-on` does not exist |
| Wardrobe page | Missing | Core feature missing |
| Outfits page | Missing | Core feature missing |
| Saved items page | Missing | Core feature missing |
| AI Chat | Missing | Core feature missing |
| StyleDNA quiz | Missing | Onboarding missing |
| StyleDNA profile | Missing | Core personalization missing |
| Onboarding flow | Missing | First-time user experience broken |
| Middleware | Missing | No auth gating on routes |
| Error boundaries | Missing | App crashes on any error |
| Sentry / error tracking | Missing | No observability |
| Rate limiting | Missing | API is unprotected |
| API routes | Missing | No backend API exists |
| Webhook handling | Missing | No Stripe integration |
| Email service | Missing | No SendGrid / Postmark |
| Image optimization | Missing | Raw `<img>` tags |
| Caching layer | Missing | No Redis / react-query |
| Real-time sync | Missing | No Supabase Realtime |

**Verdict:** 20 of the 21 critical systems for the MVP are missing. The only system that exists is the landing page.

---

## 12. Broken Navigation (5/10)

### What Works
- `/` → Landing page
- `/login` → Auth page
- `/dashboard` → Dashboard (but wrong content)
- `/tryon` → Try-On page
- `/profile` → Profile page
- `/pricing` → Pricing page

### What Is Broken
- `/login` has a `#technology` link in the header that goes nowhere.
- The Try-On page has a "Home" button that goes to `/` (correct) but the nav is completely different from the landing page.
- `/home` link in Profile page returns a 404 (it should be `/`).
- No 404 page is implemented (`not-found.tsx` exists but is basic).
- No redirect after login. The `next` query param is parsed (`/login?next=/tryon`) but the login form does not redirect to it after success.

---

## 13. Missing Authentication Logic (2/10)

### What Is Broken
- **JWT in localStorage.** `localStorage.setItem('fitora_token', token)` — this is the wrong approach. It should be httpOnly cookies managed by Supabase.
- **No token refresh.** If the token expires, the user is silently logged out with no refresh mechanism.
- **No CSRF protection.** The custom auth API is vulnerable to CSRF attacks.
- **`/api/user/me` does not exist.** The profile page calls `/api/user/me` which returns a 404.
- **`/api/auth/login` does not exist.** The auth form posts to an API route that does not exist.
- **No password hashing.** The auth form sends plaintext passwords to a non-existent API.
- **No OAuth.** Google, Apple, and magic link auth are all missing despite being in the architecture.
- **Auth state is not reactive.** The nav does not know if the user is logged in. The `fitora_token` is only checked on initial load.

---

## 14. Dashboard Readiness (2/10)

### The Dashboard Is Wrong
The current dashboard (`app/dashboard/page.tsx`) is a **seller analytics dashboard** showing:
- Total try-ons (`12,450`)
- Unique users (`3,890`)
- Conversion rate (`12.7%`)
- Revenue (`Rs 528,000`)
- Device breakdown charts
- City breakdown charts
- Recent try-on actions table

This is not the user dashboard. This is an admin panel. A user who signs up to get fashion advice does not want to see KPIs.

### What The Dashboard Should Be
- AI "Outfit of the Day"
- Weekly style tips
- Wardrobe suggestions
- Saved outfits
- AI chat preview
- "Ask your stylist" CTA

**Verdict:** The dashboard needs to be completely rewritten.

---

## 15. Database Readiness (2/10)

### What Is Good
- Migration files exist in `supabase/migrations/`.

### What Is Bad
- **No Supabase client is configured.** There is no `lib/supabase/client.ts` or `lib/supabase/server.ts` or `lib/supabase/middleware.ts`.
- **Migrations are not applied.** The database schema exists as SQL files but the Supabase project may not have these tables created.
- **No database types.** There are no generated TypeScript types from Supabase.
- **No database queries.** Not a single page queries the database. All data is hardcoded or fetched from non-existent API routes.
- **No RLS policies.** The migration files may define tables, but there is no evidence RLS is enabled or tested.
- **No connection pooling.** Even if Supabase were configured, there is no PgBouncer or connection pooling setup.
- **No seed data.** There is no way to populate the database with test data for development.

---

## Summary: What Must Be Deleted

1. **The entire Dashboard page** (`app/dashboard/page.tsx`). It is a seller analytics dashboard. Replace it with a user-facing AI feed.
2. **The custom JWT auth system** (in `app/auth/page.tsx`). Replace with Supabase Auth.
3. **All inline theme logic** (in every page). Extract to a `ThemeProvider`.
4. **All inline SVG icons** (in every page). Use `lucide-react`.
5. **The hardcoded product catalog** in Try-On. Replace with dynamic data.
6. **The hardcoded fallback analytics** in Dashboard. Delete entirely.
7. **The `.placehold` files** in `lib/ai/providers/`. Either implement them or delete them.

## Summary: What Should Stay

1. **The landing page** (`app/(marketing)/page.tsx`) — MVP ready with minor fixes.
2. **The Hero component** — Excellent, keep it.
3. **The Features component** — Good, keep it.
4. **The PricingPreview component** — Good, keep it.
5. **The CTA component** — Good, keep it.
6. **The `cn()` utility** — Keep it, it is correct.
7. **The `globals.css` design tokens** — Keep the color palette and CSS variables.
8. **The app router structure** — The route groups are correct.
9. **The migration files** — They just need to be applied.

## Summary: What Is MVP Ready

1. **Landing Page** — Yes, with minor fixes.
2. **Auth Page (visuals only)** — The UI is good, but the logic is broken. Keep the visual design, replace the auth logic.
3. **Try-On Page (visuals only)** — The UI is decent, but it needs real products, real AI, and a real API.
4. **Profile Page (visuals only)** — The UI is comprehensive, but it needs real data.
