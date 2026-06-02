# Style Stylist

> The AI that understands you deeply and styles you flawlessly.

---

## Overview

The Style Stylist is FITORA's core intelligence engine. It analyzes the user's StyleDNA, body type (opt-in), preferences, budget, and occasion to recommend the perfect outfit, regardless of whether the user owns the items or not.

## User Story

> "I have a job interview on Friday. I own a navy blazer, black pants, and a white shirt. What should I wear, and what might I be missing?"

## Architecture

### User Input

- **Occasion:** "job interview"
- **Wardrobe items:** user can select from their digital closet or describe verbally
- **Preferences:** already stored in StyleDNA (warm tones, minimal jewelry, etc.)
- **Budget:** range-aware

### AI Pipeline

1. **Parse the request:** Intent → `outfit-styling`
2. **Fetch StyleDNA:
**   - Warm undertone → suggest warm tones → navy is fine, but navy/coal gray/warm navy would be even better.
   - Body type (opt-in):
3. **Scan Wardrobe (User-Owned):**
   - Query wardrobe_items filtered by user_id and category
   - Find compatible items: "You already own a navy blazer and black pants which are perfect for business casual."
4. **Suggest Missing Pieces (Catalog Search):**
   - If needed: "A charcoal wool tie would complement this."
5. **Generate Outfit Composition:**
   - Top: White button-up (owned)
   - Blazer: Navy (owned)
   - Bottoms: Black slim-fit chinos (owned)
   - Accessories: "Consider adding a burgundy leather briefcase ($149) and matte black oxford shoes ($89)."
   - **CTA:** [Try It On] [See Details] [Add All to Cart]
6. **Compile with Try-On Image (if user wants):**
   - If the user asks for a visual: generate an AI image showing the final look.

## Guardrails

- Body-positive only. Never "this won't look good on you."
- Budget-aware: "Based on your budget range for mid-tier items, here are options under $200."
- StyleDNA-aligned: no cold tones for warm undertones, no florals for minimalists, etc.

## Data Model

```ts
interface OutfitStylingRequest {
  userId: string;
  occasion: string;
  fromWardrobe: boolean; // true = use owned items, false = suggest from catalog
  includeMissing: boolean; // suggest missing pieces from catalog?
  budgetRange?: { min: number; max: number; currency: string };
}

interface OutfitStylingResult {
  id: string;
  label: string; // "Smart Business Casual for Job Interviews"
  description: string;
  items: OutfitItem[];
  confidence: number; // 0-100
  styleDnaMatch: number; // 0-100
  catalogItems: ProductRecommendation[]; // If user wants to buy missing pieces
  createOnDate: string;
}

interface OutfitItem {
  id: string; // wardrobe_item id or product id
  type: 'wardrobe' | 'catalog' | 'suggestion';
  name: string;
  color?: string;
  reason: string; // "This navy blazer warms up your skin tone."
  imageUrl?: string;
}
```

## Key File

```
lib/ai/style-stylist.ts          # Main logic
lib/ai/style-stylist.test.ts     # Unit tests
ops/prompts/outfit-styling.md    # Prompt template
```