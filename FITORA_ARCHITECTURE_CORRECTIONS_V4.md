# FITORA MASTER ARCHITECTURE (V4 CORRECTIONS APPLIED)

> **Document Status:** Immutable V1 Core Architecture
> **Role:** Ex-Apple Human Interface Designer, Ex-Tesla Product Architect, Luxury Fashion Product Director
> **Mission:** Build the Fashion Intelligence Operating System.

## 1. UPDATED ROUTE ARCHITECTURE (LEAN & UNIFIED)

We are eliminating route bloat. Confidence is embedded, not isolated. AURA is unified.

**Approved Core Routes:**
*   `/` (Landing - "Stop guessing what looks good on you.")
*   `/choose-path` (Identity - "Who are you?")
*   `/auth` (Unified Login/Signup)
*   `/onboarding` (StyleDNA Extraction)
*   `/aura` (The Heart - Unified Multimodal Intelligence)
*   `/discover` (Inspiration - "Why this fits you")
*   `/wardrobe` (The Intelligence Vault)
*   `/try-on` (The Virtual Studio)
*   `/glow-up` (Holistic Transformation)
*   `/profile` (Style Evolution)
*   `/subscription` (Unlock Your Next Level)

## 2. UPDATED FOLDER STRUCTURE

```text
app/
├── page.tsx                           # Landing
├── choose-path/                       # Path selection
│   └── page.tsx
├── auth/                              # Seamless Authentication
│   └── page.tsx
├── onboarding/                        # Identity & StyleDNA Extraction
│   └── page.tsx                       # Spatially animated flow (no sub-routes needed, handle via state/motion)
├── aura/                              # The Heart of the OS
│   └── page.tsx                       # UNIFIED Multimodal Interface (Chat/Voice/Camera in one)
├── discover/                          # Intelligence Feed
│   └── page.tsx                       # Curated Inspiration with AI explanations
├── wardrobe/                          # The Intelligence Vault
│   └── page.tsx
├── try-on/                            # The Virtual Studio
│   └── page.tsx
├── glow-up/                           # Transformation Engine
│   └── page.tsx
├── profile/                           # Style Evolution & Confidence Tracking
│   └── page.tsx
└── subscription/                      # Aura Core, Ascend, Black
    └── page.tsx
```

## 3. UPDATED COMPONENT ARCHITECTURE

*   **AuraCommandPill:** A persistent, floating multimodal component at the bottom center of `/aura`. It dynamically morphs between a text input, a glowing voice waveform, and a camera viewfinder without ever changing the URL.
*   **LiquidGlassCanvas:** Replaces "Cards". Borderless, deeply blurred `backdrop-filter: blur(40px)`, relying on inner specular highlights (1px white 15%).
*   **EvolutionTimeline:** A component used in `/profile` and `/aura` to visually track Confidence Growth and Style Progress over time.
*   **IntelligenceOverlay:** Used in `/discover` to superimpose the "Why this fits you" LLM reasoning directly over full-bleed imagery using Playfair Display typography.

## 4. UPDATED USER JOURNEY: "THE TRANSFORMATION"

**Stage 1: The Promise**
*   User visits `/`. The message is clear: "Meet AURA. Your personal Fashion Intelligence."
*   User taps "Discover My Best Version".

**Stage 2: Identity Sync (Onboarding)**
*   User enters `/onboarding`. They don't fill out a form; they have a spatial, visual conversation defining Height, Shape, Tone, Confidence, Budget.
*   *Climax:* "Generating your StyleDNA..." - A premium, Liquid Glass animation calculating their vector.

**Stage 3: The Intelligence Hub (AURA)**
*   User drops into `/aura`. They see a unified environment.
*   *Greeting:* "Good Evening, [Name]."
*   *Layers visible:* Confidence Score, Style Evolution trend, Wardrobe Health, and Today's Mission.
*   At the bottom, the **Aura Command Pill** pulses quietly, waiting for text, voice, or lens input.

**Stage 4: Asset Ingestion & Transformation**
*   User navigates to `/wardrobe` to "Build Your Fashion Intelligence Vault."
*   User goes to `/try-on` to "See Your Next Best Version."
*   User goes to `/glow-up` to "Discover Hidden Style Potential" (face, hair, glasses analysis).

**Stage 5: Evolution Reflection**
*   User checks `/profile` to see "Your Style Evolution," tracking how their Confidence Score and StyleDNA have matured over time.

## 5. UPDATED DATABASE SCHEMA REQUIREMENTS

To make AURA "feel alive," the database must store memory, confidence, and evolution.

**Enhancements to `profiles` table:**
*   `confidence_score` (Integer 0-100)
*   `confidence_history` (JSONB: array of timestamps and scores)
*   `current_style_mission` (Text)
*   `wardrobe_health_score` (Integer 0-100)

**New Table `aura_memories`:**
*   `user_id` (UUID)
*   `memory_type` (Enum: 'style_mistake', 'style_win', 'goal', 'preference')
*   `content` (Text: e.g., "User felt insecure in bright yellow", "User loved the tailored fit of the navy blazer")
*   `created_at` (Timestamp)

*This allows AURA to query `aura_memories` before generating any response, ensuring deeply personalized intelligence.*

## 6. UPDATED AURA ARCHITECTURE (UNIFIED INTELLIGENCE)

AURA is NO LONGER split into `/chat`, `/voice`, and `/camera`.

**The `/aura` Page Structure:**
*   **Z-Index 0 (Background):** Deep Obsidian (`#0A0A0A`) with subtle, slow-moving Gold/Violet radial gradients.
*   **Z-Index 10 (The Dashboard Layer):**
    *   Welcome text (`Space Grotesk`).
    *   Confidence Score & Style Evolution Graph.
    *   Today's Mission / AI Recommendation.
*   **Z-Index 20 (The Multimodal Feed):**
    *   When the user interacts, the Dashboard smoothly blurs and scales back.
    *   The feed is fluid text written directly onto the glass background. No chat bubbles.
*   **Z-Index 50 (The Command Pill):**
    *   Bottom-center floating pill.
    *   Contains Camera Icon, Expanding Text Input, and Voice Icon.
    *   Tapping Camera expands the pill into a live viewfinder overlaying the background.
    *   Tapping Voice dims the UI and turns the pill into a pulsing audio visualizer.
    *   Everything happens *in place*.

## 7. DETAILED IMPLEMENTATION ROADMAP

**Phase 1: The Purge & Foundation (Days 1-3)**
*   Delete all legacy routes, folders, and B2B SaaS dashboard remnants.
*   Establish the exact routing structure defined in Section 2.
*   Implement the Liquid Glass Design System tokens in `globals.css` and `tailwind.config`.

**Phase 2: Identity & The Hub (Days 4-7)**
*   Build `/choose-path` and `/auth` with immersive, full-bleed spatial designs.
*   Build `/onboarding` as a multi-step Framer Motion experience.
*   Build the core `/aura` dashboard layout (Confidence Score, Evolution, Mission).

**Phase 3: Multimodal AURA (Days 8-12)**
*   Build the `AuraCommandPill` with seamless Framer Motion transitions between Text, Voice (UI only), and Camera (UI only) modes.
*   Integrate the LLM streaming endpoint directly into the `/aura` feed, enforcing "no chat bubbles" typography.

**Phase 4: Transformation Engines (Days 13-20)**
*   Build `/wardrobe` ("Build Your Vault").
*   Build `/discover` ("Why this fits you" feed).
*   Build `/try-on` ("See Your Best Version").
*   Build `/glow-up` ("Discover Hidden Potential").

**Phase 5: Evolution & Lock-in (Days 21-25)**
*   Build `/profile` (Style Evolution graphs, Confidence history).
*   Build `/subscription` (Aura Core, Ascend, Black).
*   Final polish: Ensure every interaction utilizes Apple-grade spring physics and liquid glass materials.