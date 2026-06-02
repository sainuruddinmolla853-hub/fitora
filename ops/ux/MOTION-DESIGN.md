# Motion Design

> How animation adds life and delight to FITORA.

---

## Philosophy

Animation is not decoration — it's communication. Every motion in FITORA serves a purpose: it guides attention, provides feedback, or creates delight. Motion must feel premium, smooth, and never janky.

## Principles

1. **Purpose over decoration.** Only animate if it helps the user understand.
2. **Smoothness.** 60fps always. No clip-path animations on scroll. Use `transform` and `opacity`.
3. **Respect reduced motion.** `prefers-reduced-motion` always checked.
4. **Contextual speed.** Slow for emphasis, fast for feedback.

## Animation System

### Duration Tokens

| Name | Value | Use Case |
|------|-------|----------|
| `instant` | 0ms | State change, no animation |
| `fast` | 150ms | Button hover, small state changes |
| `normal` | 300ms | Page transitions, card reveals |
| `slow` | 500ms | Modal open, major reveal |
| `xslow` | 800ms | Hero entrance, showcase |

### Easing Tokens

| Name | Value | Use Case |
|------|-------|----------|
| `ease-out` | `cubic-bezier(0, 0, 0.2, 1)` | Entrance (faster start, slow finish) |
| `ease-in` | `cubic-bezier(0.4, 0, 1, 1)` | Exit (slow start, faster finish) |
| `ease-in-out` | `cubic-bezier(0.4, 0, 0.2, 1)` | General transitions (neutral) |
| `bounce` | `cubic-bezier(0.19, 1, 0.22, 1)` | Success, checkbox checked |

### Common Patterns

```ts
// Tailwind config extensions
transitionDuration: {
  instant: '0ms',
  fast: '150ms',
  normal: '300ms',
  slow: '500ms',
  xslow: '800ms',
}
transitionTimingFunction: {
  'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
  'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
  'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
  'bounce': 'cubic-bezier(0.19, 1, 0.22, 1)',
}
```

### Page Transitions

```
Exit: Fade out (opacity: 1 -> 0, 150ms)
Enter: Fade in + scale up (opacity: 0 -> 1, scale: 0.98 -> 1, 300ms, ease-in-out)
```

### Modal/Dialog Transitions

```
Backdrop: Fade in (opacity: 0 -> 0.5, backdrop-blur, 200ms)
Modal: Slide up + scale (translateY: 10px -> 0, scale: 0.96 -> 1, 300ms, ease-out)
Exit: Reverse
```

### List/Card Animations

```
Card enter (on scroll): Fade up (opacity: 0 -> 1, translateY: 20px -> 0, 400ms, ease-out)
Card hover: Subtle lift (translateY: -2px, shadow-lg, 150ms, ease-out)
Card loading: Skeleton shimmer (shimmer gradient, 1.5s loop)
```

### Loading States

| Scenario | Animation |
|----------|-----------|
| Page loading | Skeleton UI (shimmer, 0.8s loop) |
| Image loading | Blur + color placeholder → sharp reveal (300ms) |
| AI thinking | Pulsing dots or typing animation |
| Try-On loading | Morphing garment_animations |
| Form submitting | Button spinner (inline, no layout shift) |

### Success/Error Feedback

```
Success:
  1. Checkbox / checkmark scales from 0 -> 1 (bounce, 300ms)
  2. Confetti particle burst (optional, 600ms)
  3. Toast notification slides in from top (300ms, stays 3s, fades out)

Error:
  1. Form field shakes (translateX: -5px -> 5px -> 0, 300ms)
  2. Error message fades in below field (150ms)
  3. Toast notification slides in with red accent
```

### AI Typing Effect

```
User: "What should I wear for a date?"
AI: "Hmm, let me think..." (3 second pause with pulsing dots)
Then text appears character by character, like a chatbot (50ms per character)
```

## Implementation

### Tech Stack

- **Framer Motion** for complex react animations (transitions, layouts, animations)
- **CSS Transitions** for simple hover & state changes
- **Tailwind transitions** for simple Tailwind-first animations

### Performance Rules

- Use `transform` and `opacity` for animations (GPU-accelerated).
- Use `will-change` on elements that will animate.
- Avoid animating `width`, `height`, `top`, `left`, `margin`, `padding`.
- Use `requestAnimationFrame` for JS-based animations.
- Batch DOM reads and writes. Use `requestIdleCallback` for non-critical animations.
- Lazy load animation libraries. Only Framer Motion is bundled for core transitions.

```tsx
// Good: transform and opacity
className="transition-transform duration-500 ease-out hover:-translate-y-1"

// Bad: avoid layout properties
className="transition-all duration-500" // Avoid "all" - specify transform/opacity
```