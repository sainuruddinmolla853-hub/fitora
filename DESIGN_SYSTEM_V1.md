# FITORA Design System V1

> **Style Identity:** Apple Liquid Glass × Swiss Minimalism × Luxury Fashion Editorial.
> **Philosophy:** High-contrast luxury, cinematic depth, and the precision of a high-end fashion magazine.

---

## 1. Color Tokens

The palette is anchored in depth and luminosity. We use "Rich Black" for depth and "Liquid Gold" for focus.

### 1.1 Core Palette
| Token | Hex | Role |
| :--- | :--- | :--- |
| `background` | `#0C0A09` | Deepest obsidian. The void. |
| `foreground` | `#FAFAF9` | Off-white / Pearl. Pure legibility. |
| `primary` | `#CA8A04` | Gold. Action, luxury, and AI intelligence. |
| `secondary` | `#44403C` | Stone. Supporting elements and metadata. |
| `accent-bright` | `#FACC15` | Radiant Yellow. High-contrast highlights. |
| `stroke-soft` | `rgba(250, 250, 249, 0.14)` | Fine hairline borders. |

### 1.2 Surface Layers (Liquid Glass)
| Token | Value | Use |
| :--- | :--- | :--- |
| `surface-glass-1` | `rgba(250, 250, 249, 0.05)` | Subtle depth. Background cards. |
| `surface-glass-2` | `rgba(250, 250, 249, 0.12)` | Focused depth. Modals and pills. |
| `surface-glass-3` | `rgba(250, 250, 249, 0.18)` | Interactive depth. Hover states. |

---

## 2. Typography System

Luxury is defined by the tension between a serif display and a geometric sans.

### 2.1 Font Families
*   **Display (Headings):** `Cormorant` (Serif). Elegant, sophisticated, editorial.
*   **Body (UI/Copy):** `Montserrat` (Sans-Serif). Modern, geometric, precise.

### 2.2 Type Scale
| Level | Size | Weight | Leading | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- |
| **Display Hero** | `clamp(2.75rem, 7vw, 6.2rem)` | 600 | 0.95 | -0.03em |
| **Headline Lg** | `2.5rem` | 500 | 1.05 | -0.02em |
| **Headline Md** | `1.75rem` | 500 | 1.10 | -0.01em |
| **Body Base** | `1rem` (16px) | 400 | 1.55 | -0.005em |
| **Body Small** | `0.875rem` (14px) | 400 | 1.50 | 0.01em |
| **Eyebrow** | `0.68rem` | 600 | 1.40 | 0.16em (Caps) |

---

## 3. Spacing System

Based on a strict 4px grid. Space is treated as a luxury asset.

| Token | Value | Usage |
| :--- | :--- | :--- |
| `space-1` | 4px | Intra-element (icon + text) |
| `space-2` | 8px | Label + Input |
| `space-4` | 16px | Small card padding |
| `space-6` | 24px | Standard section gap / Card padding |
| `space-10` | 40px | Large section break |
| `space-16` | 64px | Page section separation |

---

## 4. Motion System

Motion in FITORA feels physical and intentional. No bouncy, playful transitions.

### 4.1 Timing & Easings
*   **Luxury Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (The "Apple" feel).
*   **Drift Duration:** `600ms` for page transitions.
*   **Reaction Duration:** `200ms` for hover/click.
*   **Reveal Duration:** `800ms` for AI generation results.

### 4.2 Standard Presets
*   **Fluid Fade:** Opacity `0 -> 1` + Y-offset `20px -> 0px`.
*   **Glass Expand:** Scale `0.98 -> 1` + Blur `20px -> 14px`.

---

## 5. Glassmorphism System (Liquid Glass)

Every glass element must feel like it has weight and refractive index.

| Property | Level 1 (Background) | Level 2 (Interactive) | Level 3 (Floating) |
| :--- | :--- | :--- | :--- |
| **Backdrop Blur** | 12px | 20px | 40px |
| **Opacity** | 4% | 8% | 14% |
| **Border** | 1px Solid `stroke-soft` | 1px Solid `stroke-soft` | 1.5px Solid `rgba(250, 250, 249, 0.2)` |
| **Shadow** | `0 8px 32px rgba(0,0,0,0.2)` | `0 16px 42px rgba(0,0,0,0.4)` | `0 32px 64px rgba(0,0,0,0.5)` |

---

## 6. Component Variants

### 6.1 Button Variants
1.  **Glass Primary:** Gold gradient (`#FCD34D` to `#CA8A04`), 600 weight, 1px glow shadow.
2.  **Ghost Secondary:** Glass background (`surface-glass-1`), pearl border, white text.
3.  **Minimal Text:** No background, underline on hover, `eyebrow` styling.

### 6.2 Input Variants
*   **Glass Field:** Full glass container, `radius-md`, focus state increases border opacity to 40%.
*   **The Editorial Underline:** No background, 1px bottom border only, focuses with a gold glow transition.

### 6.3 Card Replacements
*   **The Museum Frame:** No border, large padding, gold `eyebrow` tag, centered content.
*   **The Liquid Card:** Level 2 Glass, `radius-lg`, high-fidelity shadow.

---

## 7. Aura Intelligence Components

Signature AI-driven elements that define the FITORA experience.

### 7.1 Aura Orb
*   **Visuals:** A diffuse, multi-layered radial gradient.
*   **Colors:** `#CA8A04` (Core), `#0C0A09` (Outer Fallback).
*   **Behaviors:**
    *   **Idle:** Slow breathing (10s loop), scale `1 -> 1.05`.
    *   **Thinking:** Rapid rotation of inner blurs + pulse.
    *   **Success:** Expansion + Gold flash.

### 7.2 Aura Command Pill
*   **Design:** A floating Level 3 Glass pill docked at the bottom center.
*   **Dimensions:** Height `48px`, Width dynamic.
*   **Interaction:**
    *   Click to expand into "Command Center".
    *   Type-ahead suggestions appear in a glass list above.
    *   Gold accent on the cursor/caret.

---

## 8. Anti-Patterns (The "Unfashionable")
*   ❌ No standard blue `#007AFF`.
*   ❌ No rounded corners above `1.6rem` (keep it architectural, not bubbly).
*   ❌ No emojis in functional UI.
*   ❌ No layout shifts on hover.
*   ❌ No grey `#808080`. Use `stone` or `rich black` variants.
