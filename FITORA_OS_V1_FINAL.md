# FITORA OS V1: THE FASHION INTELLIGENCE MASTER BLUEPRINT

> **Document Status:** Immutable V1 Final Architecture (CTO Approved)
> **Mission:** Build the world's first Fashion Intelligence Operating System.
> **Core Paradigm:** AURA is the brain. Everything else is a module of AURA.

---

## 1. BRAND PHILOSOPHY
FITORA is not a generic fashion app, nor a simple e-commerce tool. It is an OS designed to elevate the human aesthetic experience. 

*   **The Mindset:** "Stop guessing what looks good on you."
*   **The Aesthetic:** Swiss Minimalism + Apple Liquid Glass + Neo-Futurism + Luxury Fashion Editorial. (Deep Obsidian `#0A0A0A`, Pure Light `#FFFFFF`, Aura Gold `#D4AF37`, Aura Violet `#7B61FF`).
*   **The Promise:** Every screen, every interaction must leave the user feeling more confident, more understood, and more aspirational than before.

---

## 2. USER PSYCHOLOGY
The entire system is a behavioral transformation engine. We do not sell clothes; we sell confidence.

*   **Radical Empathy:** The UI never shames. It explains *why* something works or doesn't work based on geometry, color theory, and personal goals.
*   **Cognitive Offloading:** AURA handles the anxiety of decision-making. The user trusts the system to know their wardrobe, the weather, and their schedule.
*   **Aspirational Validation:** Providing structured proof that the user is improving, eliminating "Imposter Syndrome" in fashion.

---

## 3. EMOTIONAL JOURNEY (THE ASCENT)
1.  **Curiosity:** "Discover My Best Version" (Landing Page).
2.  **Vulnerability:** The Identity & StyleDNA Extraction (Onboarding). The user shares their insecurities and goals.
3.  **Revelation:** Entering the AURA Hub. The realization: *"Damn... this app understands me."*
4.  **Habituation:** The Daily Habit Loop. Checking AURA every morning for "Today's Outfit" and "Today's Mission."
5.  **Transformation:** Seeing quantitative proof of their growth via the Confidence Engine and Transformation Lab.

---

## 4. AURA INTELLIGENCE SYSTEM
AURA is not a chatbot on a `/chat` route. AURA is the Operating System. It is a unified, omnipresent multimodal intelligence (Text, Voice, Camera) that powers four core modules.

**The Four Modules of AURA:**
1.  **Fashion Vault** (Formerly Wardrobe)
2.  **Inspiration Engine** (Formerly Discover)
3.  **Virtual Studio** (Formerly Try-On)
4.  **Transformation Lab** (Formerly Glow-Up)

**The Daily Habit Loop (Embedded in AURA Hub):**
To ensure daily retention, the AURA Hub dynamically generates:
*   **Today's Outfit:** Instant recommendation based on local weather and clean inventory.
*   **Today's Mission:** Micro-challenges (e.g., "Wear a color you usually avoid").
*   **Today's Challenge:** A specific style prompt to push boundaries safely.
*   **Today's Upgrade:** A single, high-impact suggestion (grooming, accessory, or purchase).

---

## 5. MEMORY ARCHITECTURE (THE AURA GRAPH)
For AURA to be truly intelligent, it must possess deep, interconnected memory. A generic `aura_memories` table is insufficient. The database must track the nuanced evolution of the user's style.

**Core Data Structures:**
*   `style_preferences`: Hard rules and shifting tastes (e.g., "Hates crew necks", "Prefers earth tones").
*   `style_mistakes`: Logged failed experiments to prevent AURA from repeating bad advice.
*   `style_wins`: Highly rated outfits and combinations that form the user's core aesthetic.
*   `confidence_events`: Timestamps of when the user felt incredible or insecure, tied to specific garments or events.
*   `outfit_history`: A ledger of what was worn, when, and to what occasion.
*   `recommendation_feedback`: The explicit +/- rating on AURA's suggestions to train the local vector model.

*Result:* When a user asks, *"Give me something like that navy blazer recommendation from last month,"* AURA instantly understands the context, the success of that recommendation, and the psychological impact it had.

---

## 6. CONFIDENCE ENGINE
Confidence is not a separate page; it is the output of the OS.

*   **The Confidence Score:** A living metric (0-100) visible on the AURA Hub.
*   **Growth Tracking:** Visualized in the user's profile, showing the trajectory of their style evolution over time.
*   **Psychological Triggers:** Earning points for logging outfits, completing Today's Mission, and trying new silhouettes in the Virtual Studio.

---

## 7. FASHION VAULT (Module of AURA)
*Replaces the generic "Wardrobe".*

*   **Purpose:** The ingested reality of the user's physical assets.
*   **Intelligence:** AURA analyzes uploaded garments for fabric, cut, season, and color theory compatibility. 
*   **UX:** A pristine, dark-mode canvas where clothes float freely, rather than being trapped in white e-commerce grids.

---

## 8. VIRTUAL STUDIO (Module of AURA)
*Replaces the generic "Try-On".*

*   **Purpose:** The creative sandbox. The safe space to experiment before committing.
*   **Capabilities:** 
    *   Mix and match items from the Fashion Vault.
    *   Apply external items from the Inspiration Engine onto the user's digital avatar/selfie.
*   **UX:** Feels like a high-end editorial photo suite. User uploads a selfie, selects combinations, generates the look, and rates the result (feeding `style_wins` or `style_mistakes`).

---

## 9. TRANSFORMATION LAB (Module of AURA)
*Replaces the generic "Glow-Up".*

*   **Purpose:** Holistic aesthetic improvement beyond clothing. The "Secret Weapon."
*   **Features:**
    *   Facial geometry analysis.
    *   Hairstyle and beard/grooming suggestions based on face shape.
    *   Glasses and accessory matching.
    *   Seasonal color palette alignment.
*   **UX:** Deeply analytical but highly encouraging. Framed as "Unlocking Hidden Potential."

---

## 10. MONETIZATION (INSPIRATION ENGINE & SUBSCRIPTIONS)

**The Inspiration Engine (Social Proof & Discovery):**
*   Not an e-commerce feed. A curated stream of *Style Wins*, *Community Glow-Ups*, *Celebrity Breakdowns*, and *Before vs. Afters*.
*   Every card includes AURA's breakdown: "Why this fits you."
*   Comparison breeds confidence when framed constructively.

**Subscription Tiers (The Aura Lock-In):**
Never use the word "Premium." 
*   **AURA Pro:** Advanced memory, faster generations.
*   **AURA Elite:** Full Transformation Lab access, deep wardrobe analytics.
*   **AURA Infinite:** Unlimited Virtual Studio rendering, priority AI processing, ultimate concierge intelligence.
