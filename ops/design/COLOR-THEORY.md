# Color Theory

> The color system of FITORA. Elegant, accessible, and emotionally resonant.

---

## Core Palette

### Primary

```
primary-50:  #f0fee7  | Lightest — backgrounds, highlights
primary-100: #e6fddb  | Lighter
primary-200: #ccffaa  | Light
primary-300: #a3e949  | Mid-light
primary-400: #8cd41a  | Primary
primary-500: #649E01  | Primary (main) — buttons, links, main accent
primary-600: #4d7a01  | Dark
primary-700: #3a5c00  | Darker
primary-800: #264000  | Darkest
primary-900: #132400  | On dark backgrounds

Hex:  #649E01
RGB:  100, 158, 1
```

### Secondary (Rose/Pink)

```
secondary-50:  #fff1f1  | Lightest
secondary-100: #ffd3d1  | Lighter
secondary-200: #ffa9a7  | Light
secondary-300: #ff8684  | Mid
secondary-400: #ff4c5c  | Secondary (main) — CTAs, Valentine's
secondary-500: #d63a48  | Darkened secondary
secondary-600: #a22733  | Dark
secondary-700: #791a24  | Darker
secondary-800: #4f1117  | Darkest
secondary-900: #26080b  | On dark

Hex:  #FF4C5C
RGB:  255, 76, 92
```

### Accent (Teal/Turquoise)

```
accent-50:  #f0fffe  | Lightest
accent-100: #d3fffe  | Lighter
accent-200: #aafffd  | Light
accent-300: #8cf5f5  | Mid
accent-400: #4ce1e6  | Accent (main) — highlights, charts
accent-500: #2cbdc4  | Darkened accent
accent-600: #1a9a9e  | Dark
accent-700: #12776a  | Darker
accent-800: #0a5249  | Darkest
accent-900: #042927  | On dark

Hex:  #4CE1E6
RGB:  76, 225, 230
```

### Neutral (Grayscale)

```
neutral-50:  #f8fafc  | Lightest
neutral-100: #f1f5f9  | Lighter
neutral-200: #e2e8f0  | Light
neutral-300: #cbd5e1  | Mid-light
neutral-400: #94a3b8  | Mid
neutral-500: #64748b  | Neutral (main)
neutral-600: #475569  | Dark
neutral-700: #334155  | Darker
neutral-800: #1e293b  | Darkest
neutral-900: #0f172a  | On dark
```

### Semantic Colors

```
Success:  #22c55e (green-500)
Warning:  #f59e0b (amber-500)
Error:    #ef4444 (red-500)
Info:     #3b82f6 (blue-500)
```

## Dark Mode Palette

All colors invert or map equivalently. Dark mode is native and seamless.

### Dark Mode Mappings

| Light Mode | Dark Mode |
|-----------|-----------|
| Slate-50 | Slate-900 |
| Slate-100 | Slate-800 |
| Slate-200 | Slate-700 |
| Slate-300 | Slate-600 |
| Slate-400 | Slate-500 |
| Slate-500 | Slate-400 |
| Slate-600 | Slate-300 |
| Slate-700 | Slate-200 |
| Slate-800 | Slate-100 |
| Slate-900 | Slate-50 |

- Primary, secondary, and accent colors stay the same (they're high contrast on both modes).
- Background flips: `bg-white` → `bg-slate-950`
- Text flips: `text-slate-900` → `text-slate-50`
- Shadows are replaced with glows in dark mode

## Using Colors

### Background

```tsx
// Dark UI mode (default)
<div className="bg-slate-950 text-slate-50">
  <div className="bg-slate-800">
    {/* Card content */}
  </div>
</div>

// Light UI mode
<div className="bg-white text-slate-900">
  <div className="bg-slate-50">
    {/* Card content */}
  </div>
</div>
```

### Buttons

```tsx
// Primary
<button className="bg-primary-500 text-white hover:bg-primary-600">
  Get Started
</button>

// Secondary (outlined)
<button className="border border-primary-500 text-primary-500 hover:bg-primary-50">
  Learn More
</button>

// Ghost
<button className="text-primary-500 hover:bg-primary-50/50">
  Cancel
</button>
```

### Links

```tsx
<a className="text-primary-500 hover:text-primary-600 hover:underline"
   href="/shop">
  Browse Products
</a>
```