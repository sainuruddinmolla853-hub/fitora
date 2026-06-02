# Emotional Design

> How FITORA makes users feel amazing, not just informed.

---

## Core Philosophy

FITORA is not a tool. It's a fashion companion that builds confidence, inspires self-expression, and makes users feel seen and styled. Every micro-interaction reinforces this emotional promise.

## 5 Emotional Pillars

### 1. Confidence

Users who come to FITORA often feel uncertain about their style. The product makes them feel stylish, informed, and self-assured.

**Patterns:**
- After a Try-On: "You look incredible in this. That color pops on you!"
- In chat: "Perfect choice for a wedding! You nailed it."
- After saving an outfit: "This is your new favorite look!"

**Micro-copy example:**
```
[After AI Outfit Suggestion]

"The AI says: 'This is YOU. The warm tones match your style DNA
and the fit will make you feel like you're in control.'"
```

### 2. Delight

Unexpected moments of joy that deepen the emotional connection.

**Patterns:**
- **Celebration moments:** New discovery, first purchase, achieving StyleDNA badge
- **Secret bonuses:** "Unlock your color season!" as a reward for activity
- **Easter eggs:** Fun fashion facts, styling tips, RTD product origin stories

### 3. Trust

Users trust FITORA with their personal data, photos, and style preferences. The design whispers: "You're safe here."

**Patterns:**
- Privacy icons next to photo upload. "Your photos are secure."
- Data control: "Delete all your data." (irreversible, and we mean it)
- Transparent AI: "AI confidence: 92%. Here's why..." (with an explanation)

### 4. Community

Users feel part of something bigger — a global fashion community that shares, inspires, and supports.

**Patterns:**
- **Social proof:** "120 people styled this outfit today."
- **Inspiration feeds:** User-generated outfits and reviews
- **Comments:** "Love this look!" - positive feedback only (we filter negativity)

### 5. Empowerment

Users don't just follow trends. They shape their own style.

**Patterns:**
- StyleDNA visualizer: "You're a Warm Minimalist. Here's what that means."
- Trend explainer: "This trend works for you because..."
- Custom settings: "Tell the AI your rules." (I don't wear skirts → AI respects this)

## Animation Principles

See `ops/ux/MOTION-DESIGN.md` for detailed animation specs.

### Principles

1. **Movement signals life.** Subtle, smooth animations make the app feel alive.
2. **No jank.** 60fps or nothing. Use `will-change` for expensive animations.
3. **Purposeful motion.** Every animation has a job: loading state, transition, confirmation, or delight.
4. **Accessibility:** `prefers-reduced-motion` is always respected. Fallback to instant.

### Common Animation Patterns

| Pattern | Trigger | Duration | Easing |
|---------|---------|----------|--------|
| Page transition | Route change | 400ms | ease-in-out |
| Card hover | :hover | 150ms | ease-out |
| Loading spin | Loading state | ∞ | linear |
| AI typing | Chat response | 50ms per char | linear |
| Success check | Action completed | 300ms | cubic-bezier(0.19, 1, 0.22, 1) |
| Notification slide | New notification | 300ms | ease-out |
| Try-On reveal | Result loaded | 600ms | ease-out |
| Outfit card enter | Scroll into view | 400ms | ease-out |
| Error shake | Form error | 200ms | ease-out |

### Loading States

Never show a blank screen. Always show progress — even a skeleton screen.

```
Chat thinking: "AI is drafting a response..." + animated dots
Try-On loading: Animated overlay with garment icons morphing
Search result: Skeleton cards
Image loading: Blur + color placeholder
```