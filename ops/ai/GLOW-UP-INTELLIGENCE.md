# Glow-Up Intelligence

> AI-powered analysis and recommendations for building confidence through fashion and style.

---

## Overview

Glow-Up Intelligence helps users identify small, actionable style improvements that boost their confidence. It's not about "fixing" someone — it's about finding the small details that unlock a user's potential.

## User Story

> "I'm going to a dinner party next week. My outfit is mostly black. How can I make it pop without buying a whole new wardrobe?"

## Architecture

### User Input

- **Occasion:** "dinner party next week"
- **Current outfit / wardrobe items:** user can describe or upload a photo
- **Goal:** "stand out and feel confident"
- **Budget:** "I don't want to spend more than $100 for this event"
- **Existing accessories / items:** minimal jewelry, simple watch, black leather belt

### AI Pipeline

1. **Understand the Goal**
   - Parse: "dinner party next week" → occasion: dinner party, timeframe: 7 days
   - Parse: "make it pop without buying a whole new wardrobe" → reuse existing pieces, small additions, focus on accessories
   - Parse: "$100 budget" → upper limit on new purchases

2. **Fetch StyleDNA**
   - Warm undertone → gold/copper jewelry pops more than silver
   - Skin tone → burgundy/dark espresso accessories enhance warmth
   - Body type (opt-in) → specific fit advice for silhouette
   - Style preference: "Elegant casual with a twist"

3. **Analyze Current Outfit**
   - Black base (dress/tux/suit) → needs color via accessories, no color clashes
   - Budget: $100 max for this event

4. **Generate Glow-Up Suggestions**
   - **Color Psychology:** "Burgundy or terracotta provides perfect warmth without taking focus."
   - **Key Changes:**
     - Add a burgundy silk pocket square ($35) for a pop of color
     - Gold cufflinks ($20) to bring warmth near the face
     - Dark brown leather belt ($25) to add depth
     - Fresh flowers (bouquet, $20) as a final, personal touch
   - **Why it works:**
     - "The burgundy creates a visual 'spark' on a dark background."
     - "Gold reflects your skin's warm undertone, creating a natural glow."
     - "The pocket square is a subtle, confident choice that shows attention to detail."

5. **Present Result**
   - Option 1: "Minimalist Elegance" (3 items, $65)
   - Option 2: "Bold & Confident" (4 items, $95)
   - [Try these suggestions on me] [Add to my wishlist]

## Guardrails

- **Empower, don't judge:** "Here's how to make the most of what you have," never "You need to change this."
- **Budget-sensitive:** if user says $100, no total cost >$100. Show individual item prices.
- **Assume existing wardrobe first:** Always try to suggest from existing items before shopping.
- **Privacy:** Body type data is opt-in and stored securely. No data shared with AI beyond what's needed for current request.
- **Culture-aware:** Suggestions respect user's cultural and religious norms.

## Data Model

```ts
interface GlowUpRequest {
  userId: UUID;
  occasion: string;
  goal: string;
  budget?: { max: number; currency: string };
  existingItems?: string[]; // IDs of wardrobe items to consider
  photoUrl?: string; // optional photo of current outfit
  timeframe?: string; // "next week"
}

interface GlowUpResult {
  id: UUID;
  suggestions: GlowUpSuggestion[];
  overall: string; // top-level emotional insight: "You already have the right foundation."
  perfectForYou: string; // how it matches StyleDNA
  confidenceBoost: number; // 0-100 (AI estimated)
  shoppingList?: ProductRecommendation[]; // if applicable
}

interface GlowUpSuggestion {
  change: string; // "Add a burgundy silk pocket square"
  why: string; // "Creates a visual contrast on dark backgrounds"
  estimatedCost?: number;
  estimatedEffort: 'low' | 'medium' | 'high';
}
```