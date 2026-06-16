# FITORA Design Bible v1
**Authored by:** Fusion of Apple Human Interface, LVMH Creative, and Linear Design

*Non-Negotiable Directive: Software must not look like software. It must feel like a physical, premium object. Any screen violating these standards must be rejected immediately.*

---

## 1. Color System (Liquid Obsidian & Chrome)
FITORA does not use "themes." It uses light and shadow to create depth.

*   **Primary Background:** True Black (`#000000`) or True White (`#FFFFFF`). Never use muddy grays (`#111111`) for backgrounds.
*   **Foreground/Text:** Pure contrast. (`#FFFFFF` on dark, `#000000` on light).
*   **Accents (The Spark):** Ultra-subtle Gold (`#CA8A04` or `rgba(202,138,4, 1.0)`). Used *only* for primary actions, Aura's intelligence state, and the Confidence Ring. 
*   **Muted Text:** `rgba(255, 255, 255, 0.4)` (Dark mode) or `rgba(0, 0, 0, 0.4)` (Light mode).
*   **Error/Destructive:** Muted Crimson (`#991B1B`). No bright standard reds.

## 2. Typography System (Editorial Precision)
If the type fails, the luxury fails. 

*   **Display & Headers (Editorial):** *Ogg*, *PP Editorial New*, or *Cormorant Garamond*. Used for OOTD titles, DNA reveals, and major numbers. Must be set with tight tracking (`tracking-tight`) and generous line-height (`leading-relaxed`).
*   **Interface & Data (Swiss SaaS):** *Inter*, *San Francisco*, or *Geist*. Used for tags, micro-copy, and structural data. Must be geometric, perfectly kerning, and often set in uppercase mono for labels (`text-[10px] uppercase tracking-widest font-mono`).
*   **Prohibition:** Never use generic sans-serifs (like Roboto) for headers.

## 3. Spacing System (The Breath)
Luxury relies on negative space. Data density is the enemy of premium feel.

*   **Padding:** Use `p-8` or `p-12` for cards, not `p-4`.
*   **Margins:** Sections must have at least `mb-24` (96px) between them.
*   **Edge-to-Edge:** Hero images (OOTDs, DNA reveals) must bleed to the absolute edge of the physical screen. No borders around hero images.

## 4. Motion System (Physical Weight)
FITORA respects physics. Nothing "fades" linearly.

*   **Spring Physics:** All animations must use spring mechanics (Framer Motion). 
    *   *Standard:* `stiffness: 400, damping: 30` (Snappy, precise).
    *   *Heavy (for full cards):* `stiffness: 300, damping: 40` (Feels like moving physical glass).
*   **No Linear Easing:** Never use `ease-linear`. Use custom cubic-bezier (e.g., `[0.16, 1, 0.3, 1]`).

## 5. Iconography
*   **Style:** 1px stroke weight, sharp corners, unfilled. Phosphor Icons or custom SVG.
*   **Rule:** If a word can explain it better and fit, use the word in uppercase mono. Icons are only for absolute universal actions (Search, Camera, Back).

## 6. Glassmorphism Rules
*   **The Material:** Glass is used to separate layers without using solid colors.
*   **Dark Mode Glass:** `bg-white/5` with `backdrop-blur-3xl` and a `border-white/10` 1px stroke.
*   **Light Mode Glass:** `bg-black/5` with `backdrop-blur-3xl` and a `border-black/10` 1px stroke.
*   **Prohibition:** Do not stack glass on glass. Glass must only sit on top of the solid background or a high-res image.

## 7. Card Rules
*   **Shape:** `rounded-3xl` (24px radius) for major cards, `rounded-xl` for inner elements.
*   **Shadows:** Shadows do not exist in dark mode (use borders). In light mode, use ultra-diffuse, long shadows (`shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)]`).
*   **Interaction:** All clickable cards must scale down slightly on press (`active:scale-[0.98]`).

## 8. Animation Rules (The Illusion of Labor)
*   **Rule of Labor:** AI must not feel instant. Instant feels cheap. If an action takes < 100ms on the backend, artificial delay (800ms - 1.5s) MUST be introduced via an elegant "Calculations/Scanning" animation.
*   **Shimmer, Not Spinner:** Never use a loading spinner. Use a sweeping, angled gradient shimmer over a skeletal frame.

## 9. Onboarding Rules
*   **No Forms:** Never use standard `<select>` or radio buttons. Use large, selectable tactile cards or continuous fluid sliders.
*   **No Pages:** Onboarding is a single screen where questions fluidly transition in/out via AnimatePresence.
*   **The Reveal:** The end of onboarding must feature a full-screen, cinematic build-up before revealing the StyleDNA archetype.

## 10. Aura Rules (Ambient Intelligence)
*   **Placement:** Aura is a floating orb/pill, always accessible.
*   **No Chat UI:** Aura does not use chat bubbles (unless drilling deep into a conversation). She uses short, ephemeral, fading text overlays.
*   **Voice Priority:** The microphone is the primary input method for Aura.

## 11. Daily Mirror Rules
*   **The Hero:** The OOTD (Outfit of the Day) takes up 70% of the viewport. It must be a breathtaking 3D render or ultra-clean segmented flatlay.
*   **The Swipe:** Accepting/Rejecting an outfit must be an intuitive, haptic swipe gesture (like Tinder, but fluid).
*   **The Information:** The remaining 30% of the screen displays context (Weather, Calendar) and Evolution (Confidence Ring).

## 12. Wardrobe Rules (The Vault)
*   **The Grid:** Masonry or asymmetrical grid. Never a perfect square grid.
*   **The Assets:** Every item MUST have its background removed. Items float on a slightly contrasting solid color (e.g., `#0C0A09` on a `#000000` background).
*   **The Empty State:** Must be aspirational. *"Your vault is empty. Digitize your signature piece."*

## 13. Virtual Try-On Rules
*   **The Wait:** VTON takes 10-20 seconds. The waiting state must show a glowing scanning laser over the user's avatar, not a spinner.
*   **The Result:** The result must cross-fade beautifully over the original avatar.
*   **The Export:** Every Try-On result must have a 1-tap "Export Editorial" button that adds the FITORA watermark, the hex codes, and the brand aesthetic for Instagram sharing.