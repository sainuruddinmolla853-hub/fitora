# FITORA AUDIT V3 & MASTER EXECUTION PLAN

> **Document Status:** Immutable V1 Master Blueprint
> **Role:** Ex-Apple Human Interface Designer, Ex-Tesla Product Architect, Luxury Fashion Product Director
> **Mission:** Transform FITORA into the world's most premium Fashion Intelligence Operating System.

---

## 1. PROJECT AUDIT: THE BRUTAL TRUTH

### Existing Structure & Technical Debt
*   **The Flat Trap:** The `app/` directory currently contains 25+ flat folders (`/dashboard`, `/customer`, `/seller`, `/pricing`, `/product-library`, broken `(app)` folders). It is structured like a B2B SaaS boilerplate, not an OS.
*   **Generic Routing:** The current flow (`Landing → Signup → Dashboard`) lacks emotional build-up and narrative structure. 
*   **UI/UX Weaknesses (The SaaS Disease):**
    *   Borders, cards with shadows, and standard `<select>` dropdowns are rampant.
    *   Colors rely heavily on generic Tailwind defaults (`stone-100`, `stone-900`) instead of bespoke luxury tokens.
    *   No cohesive motion system; transitions are abrupt or rely on standard CSS rather than spring-physics.
*   **AI Architecture:** The AI is siloed in `app/api/chat` and exposed via a standard chat UI. AURA is currently a "tool" rather than the "environment."

### Missing Premium Experiences
*   **Missing Onboarding:** The StyleDNA generation is a functional form, but lacks the immersive, high-stakes "Identity Extraction" experience required for lock-in.
*   **Missing Confidence Engine:** There is no structural system (database or UI) dedicated to tracking, analyzing, or gamifying the user's confidence and style growth.
*   **Missing Glow-Up System:** Facial analysis, color theory, and grooming intelligence do not exist in the current application boundaries.
*   **Missing Luxury Typography:** Standard sans-serifs dominate; the typography scale does not reflect high-end editorial standards.

---

## 2. DESIGN SYSTEM & THEME ARCHITECTURE

### The "Liquid Glass" Theme Tokens

**Color System**
*   `void-bg`: `#0A0A0A` (Deep Obsidian - Absolute background)
*   `text-primary`: `#FFFFFF` (Pure Light)
*   `text-muted`: `#C7C9D3` (Frosted Silver)
*   `accent-luxury`: `#D4AF37` (Aura Gold - Used for achievements, premium highlights, primary CTAs)
*   `accent-intel`: `#7B61FF` (Aura Violet - Used for AI processing, data visualization, glowing effects)
*   `glass-surface`: `rgba(255, 255, 255, 0.06)` (with `backdrop-filter: blur(24px)`)
*   `glass-border`: `rgba(255, 255, 255, 0.1)`

**Typography Scale**
*   **Headings (Display/Hero):** `Space Grotesk` (Tracking: -0.04em, Weight: 300/500/700)
*   **Body/Functional:** `Inter` (Tracking: -0.01em, Weight: 300/400)
*   **Luxury Accents (Editorial):** `Playfair Display` (Italicized, used for quotes, DNA labels, AI insights)

**Motion System (Apple Human Interface)**
*   `spring-snappy`: `type: "spring", stiffness: 400, damping: 30` (For buttons, toggles)
*   `spring-fluid`: `type: "spring", stiffness: 100, damping: 20` (For page transitions, modals)
*   `aura-breathe`: 4-second CSS animation pulsing box-shadow and opacity.

---

## 3. MASTER ROUTE STRUCTURE

The new Next.js App Router hierarchy to establish the Fashion Intelligence OS.

```text
app/
├── page.tsx                           # Landing: "Stop guessing what looks good on you."
├── choose-path/                       # Identity: "Who are you?" (Customer / Seller)
│
├── auth/
│   ├── login/                         # Glassmorphic seamless entry
│   └── signup/                        #
│
├── onboarding/                        # The Identity Extraction Flow
│   ├── welcome/
│   ├── body-profile/
│   ├── style-profile/
│   ├── confidence-profile/
│   ├── goals/
│   └── generating-styledna/           # Cinematic loading state
│
├── aura/                              # The Heart of the OS
│   ├── page.tsx                       # Dashboard: Confidence, Evolution, Wardrobe Health
│   ├── chat/                          # Text modality
│   ├── voice/                         # Voice modality (Visualizer)
│   ├── camera/                        # Lens modality (Fit check)
│   ├── memory/                        # AI context management
│   └── missions/                      # Daily AI directives
│
├── confidence/                        # The Transformation Engine
│   ├── page.tsx
│   ├── score/
│   ├── growth/
│   ├── challenges/
│   ├── missions/
│   └── transformation/                # Timeline of style evolution
│
├── wardrobe/                          # Asset Intelligence
│   ├── upload/
│   ├── analysis/                      # AI fabric/fit extraction
│   ├── outfits/
│   └── recommendations/
│
├── discover/                          # The Inspiration Layer
│   ├── for-you/                       # Algorithmically aligned to StyleDNA
│   ├── confidence-boosters/
│   ├── body-type/
│   ├── luxury/
│   ├── streetwear/
│   ├── celebrity/
│   └── trending/
│
├── try-on/                            # The Virtual Studio
│   ├── selfie/
│   ├── generate/
│   ├── compare/
│   └── saved/
│
├── glow-up/                           # The Secret Weapon (Holistic Styling)
│   ├── face-analysis/
│   ├── hairstyle/
│   ├── beard/
│   ├── glasses/
│   ├── colors/
│   └── improvement-plan/
│
├── style-lab/                         # Safe Experimentation
│   ├── outfit-builder/
│   ├── color-combinations/
│   ├── capsule-wardrobe/
│   └── experiments/
│
├── profile/                           # Identity Reflection
│   ├── styledna/
│   ├── achievements/
│   ├── saved-looks/
│   ├── saved-tryons/
│   └── fashion-journey/
│
├── subscription/                      # Aura Core, Aura Ascend, Aura Black
├── seller/                            # (Phase 4)
└── settings/                          # (Hidden administrative)
```

---

## 4. USER JOURNEY MAP: "THE ASCENT"

**Stage 1: Curiosity & Commitment**
*   **Trigger:** User lands on `/`. Sees "Meet AURA. Your personal Fashion Intelligence."
*   **Action:** Taps "Discover My Best Version" -> `/choose-path`.
*   **Commitment:** Selects "I want to improve my style." Creates account `/auth/signup`.

**Stage 2: The Interview (Vulnerability)**
*   **Flow:** `/onboarding/*`
*   **Psychology:** High-investment. User provides deeply personal data (confidence level, body shape). The UI must feel like a secure, high-end vault (`#0A0A0A` backgrounds, floating glowing elements).
*   **Climax:** `/onboarding/generating-styledna`. A massive 3-second animated sequence where AURA visually compiles their data into a unique DNA vector.

**Stage 3: The Revelation (AURA Hub)**
*   **Flow:** Lands on `/aura`.
*   **Psychology:** Immediate value delivery. AURA greets them by name, displays their starting Confidence Score, and issues their first "Style Mission."

**Stage 4: Habituation (The Daily Loop)**
*   **Trigger:** Morning push notification from AURA.
*   **Flow:** Opens app to `/aura`. Uses `/aura/voice` or `/wardrobe/recommendations` to pick an outfit.
*   **Investment:** Takes a photo `/aura/camera` for a Fit Check. AURA provides analysis and awards a +1 to Confidence Score.

**Stage 5: Transformation (Glow-Up)**
*   **Trigger:** User wants a drastic change.
*   **Flow:** Navigates to `/glow-up`. Uses `/glow-up/face-analysis`.
*   **Reward:** Receives a holistic improvement plan (Hair, Glasses, Colors).

---

## 5. COMPONENT STRUCTURE (LIQUID GLASS SYSTEM)

*   `CoreLayout`: The global `z-0` wrapper containing the `#0A0A0A` void and dynamic ambient noise/gradients.
*   `AuraDock`: The central navigation pill at the bottom of the screen. Frosted glass, highly responsive.
*   `IntelligenceCard`: Replaces traditional SaaS cards. Borderless, deeply blurred backgrounds, relying on inner-shadows for edge definition.
*   `AuraOrb`: The visual representation of the AI. A complex Framer Motion component combining SVG filters and radial gradients in `#D4AF37` and `#7B61FF`.
*   `FluidText`: A typography component that allows for seamless animated kerning and leading shifts when state changes.

---

## 6. WIREFRAME VISUALIZATIONS (MENTAL MODELS)

**Choose Identity (`/choose-path`)**
*   Split screen or central carousel. Massive imagery.
*   Left: "I want to elevate my style." (Abstract, aspirational lighting).
*   Right: "I shape the future of fashion." (For sellers).

**AURA Hub (`/aura`)**
*   Top: `[Good Evening, Alexander]` in Space Grotesk.
*   Grid: 4 massive, asymmetric liquid glass panes.
    *   Top Left (Large): Confidence Score `[82%]` with glowing trend line.
    *   Top Right (Small): Wardrobe Health `[71% - Needs basics]`.
    *   Bottom: "Today's Insight" (AURA's text seamlessly typeset into the background).
*   Bottom Center: The massive `AURA Command Pill` (Mic, Camera, Text).

**Discover (`/discover/for-you`)**
*   Edge-to-edge vertical scroll (TikTok style layout but editorial pacing).
*   Overlay text: Playfair Display. "Why this fits you: The structured shoulder balances your frame."

**Subscription (`/subscription`)**
*   Black background. Three floating metallic cards that react to device gyroscope.
*   Tiers: `AURA Core` (Silver reflection), `AURA Ascend` (Gold reflection), `AURA Black` (Vantablack/Obsidian reflection).

---

## 7. TECHNICAL IMPLEMENTATION PLAN

1.  **Purge:** Delete all current routes in `app/` except for the layout shell. Remove generic Tailwind classes.
2.  **Tokenization:** Implement the `#0A0A0A`, `#D4AF37`, `#7B61FF` palette in `globals.css`. Integrate `Space Grotesk`, `Inter`, and `Playfair Display` via Next/Font.
3.  **Foundation:** Build the `CoreLayout` and `AuraDock` to establish the spatial navigation paradigm.
4.  **Routing:** Scaffold the empty directory structure outlined in the Master Route Structure.
5.  **Database Sync:** Update Supabase `profiles` schema to track `confidence_score` and `active_mission` to support the new psychology engine.

---

## 8. PRIORITY ROADMAP

### PHASE 1: THE FOUNDATION & THE HOOK (Weeks 1-2)
*   **Objective:** Nail the visual identity and the first 5 minutes of the user journey.
*   **Deliverables:**
    1.  Design System Setup (Tokens, Typography, Liquid Glass components).
    2.  `/` Landing Page.
    3.  `/choose-path` Flow.
    4.  `/auth` (Seamless login/signup).
    5.  `/onboarding/*` (The immersive StyleDNA extraction).

### PHASE 2: THE OPERATING SYSTEM (Weeks 3-4)
*   **Objective:** Build the core daily habit loop.
*   **Deliverables:**
    1.  `/aura` Hub (Dashboard UI, Confidence Score hookup, Wardrobe Health UI).
    2.  Integrate the actual LLM streaming into the new AURA Command Pill.
    3.  `/discover` Feed (UI layout and AI explanation overlays).

### PHASE 3: THE VAULT & THE MIRROR (Weeks 5-6)
*   **Objective:** Asset ingestion and experimentation.
*   **Deliverables:**
    1.  `/wardrobe/*` (Upload, categorization, and free-floating canvas UI).
    2.  `/try-on/*` (Selfie upload and outfit generation hookups).

### PHASE 4: THE SECRET WEAPON (Weeks 7-8)
*   **Objective:** The holistic transformation engine.
*   **Deliverables:**
    1.  `/glow-up/*` (Face analysis, grooming, colors).
    2.  `/confidence/*` (Missions, timeline, growth charts).
    3.  `/subscription` (Aura Black conversion flow).
    4.  `/profile` (Identity reflection).

---
*Audit complete. Ready to begin Phase 1 Execution upon command.*
