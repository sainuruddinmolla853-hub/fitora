# Production Audit Report V1

**Date:** June 3, 2026
**Project:** Fitora Fashion Intelligence OS

---

## 1. Executive Summary
This audit identifies several **Critical** architectural flaws regarding theme management, authentication state, and hydration that will cause runtime crashes or flickering in a production environment. The project's "Liquid Glass" design system is currently implemented with a heavy "cascading render" anti-pattern in React.

---

## 2. Critical Issues (Runtime / Stability / Security)

### Issue: Critical Hydration Mismatch & Cascading Renders
*   **Severity:** Critical
*   **Files:** `app/about/page.tsx`, `app/customer/page.tsx`, `app/features/page.tsx`, `app/seller/page.tsx`, `app/stylist/page.tsx`, `components/layout/AppNav.tsx`
*   **Root Cause:** The `useEffect` + `setTheme` pattern used across almost all pages causes the initial HTML (defaulting to 'dark') to mismatch with the client's `localStorage` (which might be 'light'). This triggers a hydration error and a visible "flash of unstyled content" (FOUC).
*   **Fix Recommendation:** Implement a blocking script in `layout.tsx` to set the theme class before React hydrates, or use a library like `next-themes`. At minimum, avoid `setState` in `useEffect` for theme initial state.

### Issue: Broken Authentication & Role-Based Access Control (RBAC)
*   **Severity:** Critical
*   **File:** `app/dashboard/page.tsx`
*   **Root Cause:** The dashboard attempts to authorize users by reading `fitora_role` and `fitora_token` from `localStorage`.
    1.  **Security Risk:** `localStorage` can be easily manipulated. RBAC should be handled via the server (Supabase JWT).
    2.  **Runtime Crash:** It performs a `fetch` to `/api/analytics/brand` which is not verified to exist.
    3.  **Inconsistency:** The project uses Supabase Auth, but this page ignores the Supabase session in favor of manual local storage management.
*   **Fix Recommendation:** Refactor to use `@/lib/supabase/client` to check session and user metadata (roles) on the client side, and rely on `middleware.ts` for route-level protection.

### Issue: Auth Redirection Loop / Middleware Bypass
*   **Severity:** Critical
*   **File:** `lib/supabase/middleware.ts`
*   **Root Cause:** The `protectedRoutes` array is hardcoded. If a new protected route is added to the folder structure but not this array, it remains publicly accessible, potentially exposing sensitive database data via RLS-less queries (if they exist).
*   **Fix Recommendation:** Use a more robust pattern matching for protected routes or default to protecting everything except `/login`, `/signup`, and `/`.

---

## 3. Medium Issues (React 19 / Logic)

### Issue: React 19 Ref Handling
*   **Severity:** Medium
*   **Files:** `app/aura/page.tsx`, `app/chat/page.tsx`
*   **Root Cause:** The `auto-scroll` logic uses `setTimeout` inside `useEffect` to scroll a ref. In React 19, ref cleanup and concurrent rendering might lead to "scroll-to-bottom" failing if the DOM isn't fully committed.
*   **Fix Recommendation:** Use `useLayoutEffect` or ensure the scroll logic is tied directly to the `messages` dependency without a hardcoded timeout.

### Issue: Server Action Error Handling
*   **Severity:** Medium
*   **Files:** `app/auth/actions.ts`, `app/onboarding/actions.ts`
*   **Root Cause:** Server actions use `console.error` but return `undefined` on failure. The UI (`LoginPage`, `OnboardingPage`) has no way to display these errors to the user, leading to a "silent fail" experience.
*   **Fix Recommendation:** Return an object `{ error: string }` from all actions and use `useActionState` (React 19) in the components to display errors.

### Issue: Database Schema Drift
*   **Severity:** Medium
*   **File:** `app/onboarding/actions.ts`
*   **Root Cause:** The code references a `profiles` table and `is_onboarded` column, but the current migrations in `supabase/migrations` (00019, 00020) do not show the creation of these core tables. This will cause a `404 Not Found` or `42P01` (relation does not exist) error in Supabase.
*   **Fix Recommendation:** Synchronize local migrations with the production schema immediately.

---

## 4. Cosmetic Issues (UX / DX)

### Issue: Unescaped Entities
*   **Severity:** Cosmetic
*   **Files:** `app/login/page.tsx`, `app/onboarding/page.tsx`, `components/marketing/CTA.tsx`
*   **Root Cause:** Literal `'` characters in JSX.
*   **Fix Recommendation:** Replace with `&apos;` or use curly braces `{"'"}`.

### Issue: Legacy Image Elements
*   **Severity:** Cosmetic
*   **Files:** `app/product-library/page.tsx`, `app/profile/page.tsx`, `components/marketing/Hero.tsx`
*   **Root Cause:** Using `<img>` instead of `next/image`.
*   **Fix Recommendation:** Migrate to `next/image` to comply with the project's performance standards (Liquid Glass).

---

## 5. Summary of Severity Counts
*   **Critical:** 3
*   **Medium:** 3
*   **Cosmetic:** 2 (and 23 warnings ignored per instructions)
