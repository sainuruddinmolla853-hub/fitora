# Iconography

> The visual symbols of FITORA's interface.

---

## Iconography Philosophy

Icons are **functional**, not decorative. They convey action, state, or meaning. They should be instantly recognizable and accessible.

## Icon Set: Lucide

[FITORA uses **Lucide Icons** exclusively](https://lucide.dev/).

- Single icon font-loaded via CSS, no multiple font files.
- Tree-shakeable. Only icons that are actually used are bundled.

## Icon Sizes

| Size | Use Case |
|------|----------|
| 12px | Inline badges, tight spaces |
| 16px | Buttons, small controls |
| 20px | Navigation, cards |
| 24px | Prominent UI elements |
| 32px | Feature icons, empty states |
| 48px | Large feature illustrations |

## Usage

```tsx
import { Star, ShoppingCart, Heart, Sparkles, User } from 'lucide-react'

// Inline
<Button><Star size={16} /> Save</Button>

// Standalone (with aria-label)
<Button aria-label="Add to favorites"><Heart size={20} /></Button>

// Large
<div className="text-primary-500"><Sparkles size={32} /></div>
```

## Color

```
primary:     icon color matches the primary brand color (CTAs, active states)
neutral:     neutral-500 (inactive, disabled, secondary)
destructive:   FF4C5C (error, danger actions)
success:       22c55e (success, confirmation)
```

## Custom Icons

For brand-specific or fashion-specific icons, we create custom SVG components:

```tsx
// src/components/icons/FitoraIcon.tsx
export function FitoraIcon({ size = 24, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className}>
      {/* SVG path */}
    </svg>
  )
}
```