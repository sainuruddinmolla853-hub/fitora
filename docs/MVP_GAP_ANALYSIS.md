# MVP Gap Analysis

**Date:** Sunday, May 31, 2026

## What You Have
1. A world-class product vision.
2. A meticulously designed architectural roadmap.
3. A Next.js skeleton with Tailwind and Framer Motion.
4. 18 database migration schemas (some over-engineered).

## What Is Missing (The Gap)

### Gap 1: The Core Database Client
You cannot build an app without a database.
- **Action:** Install `@supabase/supabase-js` and `@supabase/ssr`. Create `lib/supabase/server.ts` and `lib/supabase/client.ts`. Implement the `middleware.ts` for session refreshing.

### Gap 2: The StyleDNA Onboarding Flow
FITORA lives and dies by the StyleDNA. There is currently no UI or logic to capture it.
- **Action:** Build a multi-step form (using `react-hook-form` and `zod`) to capture user preferences, budget, and body type.

### Gap 3: The Digital Wardrobe
Users need a way to digitize their closet.
- **Action:** Build an upload interface that accepts an image, pushes it to Supabase Storage, and triggers a Server Action to run vision analysis (extracting color, type, pattern) to populate the `wardrobe_items` table.

### Gap 4: The AURA AI Gateway
The `lib/ai/gateway.ts` file is empty.
- **Action:** Install `@ai-sdk/core`, `@ai-sdk/openai`, and `@ai-sdk/anthropic`. Implement the `chat` method to stream responses to the frontend. Implement the `generateTryOn` method to ping Replicate.

### Gap 5: The UI Primitives
You have marketing components, but no dashboard components.
- **Action:** Install shadcn/ui. Initialize `button`, `input`, `dialog`, `skeleton`, `toast`, `card`. Build the layout shell for the authenticated `(app)` route.

## The "Kill List" Enforcement
To close this gap in 30 days, you must ruthlessly enforce the MVP Kill List. Do NOT build:
- The Social Feed.
- Follower graphs.
- Camera AR live overlays.
- B2B Enterprise widgets.
- Creator revenue shares.

**Focus exclusively on: User -> Uploads Clothes -> AURA Suggests Outfit -> User Sees Try-On.**
