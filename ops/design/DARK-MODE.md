# Dark Mode

> FITORA's dark theme strategy.

---

## Philosophy

Dark mode is not just an inversion — it's a** fundamentally different mood**. The light theme is spacious, open, and energetic. The dark theme is cozy, focused, and immersive. Both are premium, but each speaks to a different context (day vs. night, ambient brightness, user preference).

## Implementation

- **Automatic:** Detect OS preference via `prefers-color-scheme`
- **Manual:** User can toggle in settings
- **Persist:** User preference saved in `localStorage` and synced across sessions

## Dark Mode Color Adaptation

### Backgrounds

| Light Mode | Dark Mode |
|------------|-----------|
| `bg-white` | `bg-slate-950` |
| `bg-slate-50` | `bg-slate-900` |
| `bg-slate-100` | `bg-slate-800` |
| `bg-white/80` | `bg-slate-950/80` |

### Text

| Light Mode | Dark Mode |
|-----------|-----------|
| `text-slate-900` | `text-slate-50` |
| `text-slate-600` | `text-slate-300` |
| `text-slate-400` | `text-slate-500` |

### Shadows → Glows

In dark mode, shadows don't work. Instead, borders and glow effects communicate elevation.

```
Light mode: shadow-md (visible on white background)
Dark mode: border border-slate-800 or ring-1 ring-slate-800
```

### Image Handling

- **Product photos:** No change (they're already well-lit during catalog photography)
- **User photos:** Brightness/contrast may need adjustment, but display as-is by default
- **Dark mode SVG icons:** Ensure they have enough contrast (white on dark)

## Testing Dark Mode

- Always test dark mode before shipping any feature.
- Every new component defaults to light mode; dark mode adaptation must be explicit.
- Take screenshots of both modes for design review.

## Dark Mode Token Overrides

```css
:root {
  /* Light */
  --background: #ffffff;
  --foreground: #0f172a;
  --card: #f1f5f9;
  --card-foreground: #0f172a;
  --border: #e2e8f0;
  --input: #e2e8f0;
  --ring: #6464E8;
}

.dark {
  /* Dark */
  --background: #020617;
  --foreground: #f8fafc;
  --card: #0f172a;
  --card-foreground: #f8fafc;
  --border: #1e293b;
  --input: #1e293b;
  --ring: #acafff;
}
```