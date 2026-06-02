# Accessibility

> Making FITORA usable by everyone, regardless of ability.

---

## Standards

- **WCAG 2.1 AA** standard (targeting AAA where feasible)
- **Keyboard navigation:** Every interactive element has a :focus state
- **Screen reader support:** semantic HTML, ARIA labels, landmark regions
- **Color contrast:** Minimum 4.5:1 for text, 3:1 for UI components
- **Motion:** `prefers-reduced-motion` supported for all animations
- **Text scaling:** Supports up to 200% zoom without layout breaking
- **Touch targets:** Minimum 44×44dp for mobile

## Key Accessibility Features

### Keyboard Navigation

- All interactive elements have visible focus indicators
- Trap focus in modals/dialogs
- Escape key closes modals
- Tab order is logical and predictable

### Screen Reader Support

- Use semantic HTML: `<button>`, `<nav>`, `<main>`, `<article>`, `<section>`
- Use `aria-label` for icon-only buttons
- Use `aria-live` for dynamic content (chat, try-on results, etc.)
- Use `role="alert"` for error messages and notifications
- Describe image content in `alt` text (AI-generated descriptions)

### Color & Contrast

- All text meets 4.5:1 contrast ratio
- Never rely on color alone to convey meaning (always pair with icon or text)
- Colorblind-friendly palettes (avoid red/green combos without a second indicator)

### Focus Management

- When a dialog opens, focus moves to the first focusable element
- When a dialog closes, focus returns to the trigger element
- Skip links for keyboard users on complex pages

## Accessibility Checklist

- [ ] All images have alt text (stariauto-generated for AI products)
- [ ] All videos have captions
- [ ] All form fields have labels (even if visually hidden)
- [ ] All links have distinguishing features (not just color)
- [ ] All buttons have touch targets >= 44×44dp
- [ ] All animations respect `prefers-reduced-motion`
- [ ] All UI is usable at 200% zoom
- [ ] All content is navigable via keyboard
- [ ] All dynamic content (chat, alerts) is announced to screen readers