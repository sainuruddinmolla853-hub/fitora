# Fitora Project Rules

## Architecture & Framework
- **Next.js 16.2.4**: Use the latest Next.js patterns. Be aware of breaking changes (see `node_modules/next/dist/docs/`).
- **React 19.2.4**: Use modern React features.
- **Framer Motion**: Use for all high-fidelity animations.

## UI/UX Design System (Liquid Glass)
- **Palette**: 
  - Primary: `#1C1917` (Rich Black)
  - Secondary: `#44403C`
  - CTA/Accent: `#CA8A04` (Gold)
  - Background: `#FAFAF9` (Off-white / Light mode) or `#0C0A09` (Dark mode)
- **Typography**: 
  - Headings: `Cormorant`
  - Body: `Montserrat`
- **Effects**: Glassmorphism, Animated Blurs, Fluid Transitions (400-600ms).
- **Prohibited**: Emojis as icons, vibrant/playful block colors, layout shifts on hover.

## Key Conventions
- All interactive elements must have `cursor-pointer`.
- Maintain consistent max-width (`section-shell`).
- Ensure dark/light mode compatibility.

## graphify

This project has a graphify knowledge graph at graphify-out/.

Rules:
- Before answering architecture or codebase questions, read graphify-out/GRAPH_REPORT.md for god nodes and community structure
- If graphify-out/wiki/index.md exists, navigate it instead of reading raw files
- For cross-module "how does X relate to Y" questions, prefer `graphify query "<question>"`, `graphify path "<A>" "<B>"`, or `graphify explain "<concept>"` over grep — these traverse the graph's EXTRACTED + INFERRED edges instead of scanning files
- After modifying code files in this session, run `graphify update .` to keep the graph current (AST-only, no API cost)

# FITORA Motion System

Use Framer Motion.

Motion Style:
- Apple
- Linear
- Arc Browser
- Stripe

Avoid:
- flashy animations
- gaming effects
- neon effects
- random bouncing

Rules:
- 60fps
- subtle opacity transitions
- premium interactions
- smooth page transitions
- luxury fashion feel

Every animation must feel intentional.