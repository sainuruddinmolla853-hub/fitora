# Typography

> The text system of FITORA. Legible, beautiful, and intentional.

---

## Font Families

### Primary: Inter (Default)

```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
```

- **Why:** Inter is the de-facto standard for modern UI. It's neutral, legible at small sizes, and has excellent hinting.

### Display: Playfair Display

```css
font-family: 'Playfair Display', Georgia, 'Times New Roman', serif;
```

- **Why:** For decorative headings, hero text, and moments where we want to evoke luxury and elegance.

### Monospace: JetBrains Mono

```css
font-family: 'JetBrains Mono', 'Fira Code', 'Monaco', monospace;
```

- **Why:** For technical readouts, code snippets, and system messages.

## Type Scale

### Heading Scale

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|-------|------|--------|-------------|-----------------|-----|
| `h-hero` | 64px | 700 | 1.1 | -0.02em | Hero text |
| `h-1` | 48px | 700 | 1.15 | -0.01em | Page titles |
| `h-2` | 36px | 600 | 1.2 | -0.01em | Section headings |
| `h-3` | 28px | 600 | 1.25 | normal | Subsection headings |
| `h-4` | 24px | 600 | 1.3 | normal | Card titles |
| `h-5` | 20px | 600 | 1.35 | normal | Element headings |
| `h-6` | 18px | 600 | 1.4 | normal | Small headings |

### Body Scale

| Token | Size | Weight | Line Height | Letter Spacing | Use |
|-------|------|--------|-------------|-----------------|-----|
| `body-lg` | 18px | 400 | 1.6 | normal | Lead paragraphs |
| `body` | 16px | 400 | 1.6 | normal | Default body text |
| `body-sm` | 14px | 400 | 1.5 | normal | Secondary body |
| `body-xs` | 12px | 400 | 1.45 | 0.01em | Captions, notes |

### Utility Scale

| Token | Size | Weight | Line Height | Use |
|-------|------|--------|-------------|-----|
| `label` | 14px | 500 | 1.4 | Form labels |
| `button` | 14px | 600 | 1.0 | Button text |
| `overline` | 12px | 500 | 1.45 | Uppercase labels |
| `caption` | 12px | 400 | 1.5 | Small metadata |
| `badge` | 11px | 600 | 1.0 | Badges, tags |

## Responsive Typography

```
// Mobile (default)
h-hero: 36px / h-1: 32px / h-2: 24px / body: 16px

// Tablet (md:)
h-hero: 48px / h-1: 40px / h-2: 32px / body: 16px

// Desktop (lg:)
h-hero: 64px / h-1: 48px / h-2: 36px / body: 16px
```