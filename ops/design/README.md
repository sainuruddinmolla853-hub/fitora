# Design System

> The visual language of FITORA. Swiss minimal + futuristic premium.

---

## Philosophy

FITORA's design system is built on the contradiction of **inviting but assertive, clean but warm, helpful and commanding**. We名片 on sophistication, efficiency, and emotionalconnection. There should be no visual noise where it shouldn't be. Every pixel earns its place.

## Files in This Section

| File | Purpose |
|------|---------|
| [`DESIGN-TOKENS.md`](DESIGN-TOKENS.md) | Scales, spacing, shadows, borders |
| [`TYPOGRAPHY.md`](TYPOGRAPHY.md) | Font families, sizes, weights, line heights |
| [`COLOR-THEORY.md`](COLOR-THEORY.md) | Color palettes, semantic colors, accessible colors |
| [`COMPONENTS-LIBRARY.md`](COMPONENTS-LIBRARY.md) | shadcn/ui docs, custom components, usage guidelines |
| [`LAYOUT-GRID.md`](LAYOUT-GRID.md) | Spacing system, breakpoints, container sizes |
| [`ICONOGRAPHY.md`](ICONOGRAPHY.md) | Icon set, sizes, usage, custom icons |
| [`DARK-MODE.md`](DARK-MODE.md) | Dark mode strategy, token overrides, auto-switching |

## Brand Identity

### Logo

- **Primary:** FITORA wordmark with subtle "A" accent (crown or sparkle motif)
- **Icon:** Minimal "F" or abstract geometric form for favicon and small spaces
- **Usage:** Full wordmark on marketing, icon in app chrome

### Brand Voice (Visual)

- **Clean:** No unnecessary decorations, no drop shadows for decoration
- **Confident:** Bold where it matters, calm everywhere else
- **Human:** Warm colors where appropriate, human faces in imagery, real people not stock photos
- **Modern:** Sharp edges, minimal border radius (2-4px), flat design
- **Premium:** Breathing room, generous whitespace, subtle gradients strategically

## Design Tokens Summary

### Spacing

```css
--space-1: 4px
--space-2: 8px
--space-3: 12px
--space-4: 16px
--space-5: 20px
--space-6: 24px
--space-8: 32px
--space-10: 40px
--space-12: 48px
--space-16: 64px
--space-20: 80px
```

All spacing follows an 8px grid. No arbitrary values unless justified.

### Border Radius

```css
--radius-none: 0
--radius-sm: 2px
--radius-md: 4px
--radius-lg: 8px
--radius-full: 9999px
```

- Containers / cards: `radius-md` (4px)
- Buttons: `radius-sm` (2px)
- Avatar / badges: `radius-full`
- No large rounded corners (no pill buttons, no giant rounded cards). Sharp is premium.

### Shadows

```css
--shadow-sm: 0 1px 2px rgba(0,0,0,0.05)
--shadow-md: 0 2px 4px rgba(0,0,0,0.1)
--shadow-lg: 0 4px 8px rgba(0,0,0,0.15)
--shadow-xl: 0 8px 16px rgba(0,0,0,0.2)
--shadow-glow: 0 0 12px rgba(255,255,255,0.15) /* Dark mode glow */
```

Shadows are subtle and directional. No box-glow or diffuse shadows.

## Component Patterns

### Buttons

| Variant | Usage |
|---------|-------|
| **Primary** | Main CTAs. Solid background, high contrast. |
| **Secondary** | Secondary actions. Outline or muted background. |
| **Ghost** | Tertiary. No background, subtle hover. |
| **Destructive** | Danger zone. Red/danger color. |
| **Link** | Inline text actions. Underlined. |

### Cards

- White background on light, `slate-900` on dark
- Border `1px solid`, subtle `border-slate-200` (light) / `border-slate-700` (dark)
- Shadow `shadow-sm` on hover
- Padding `p-6` (24px)
- Border radius `4px`

### Forms

- Input fields: `h-10` (40px) height
- Focus ring: `ring-2 ring-offset-2 ring-primary`
- Error state: `border-destructive` + error text below
- Label always visible, not placeholder-label

## Key Values

- **Simplicity:** Remove, don't add. If a UI element can go, it should.
- **Hierarchy:** The most important thing on screen should be the most visible.
- **Feedback:** Every user action has a visible, immediate consequence.
- **Delight:** Small, purposeful animations reward the user.