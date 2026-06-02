# Recommendation Engine

> Smart, per-user product and outfit recommendations that feel like telepathy.

---

## Overview

The Recommendation Engine is the brain behind personalized product discovery, recommendation carousels, and "We think you might love..." moments. It combines user's StyleDNA with latest fashion trends to show the perfect products at the perfect time.

## How It Works

### 1. Data Collection (Behavioral + StyleDNA)

```
User Signal                     Weight
---------------------------------------------------------
Viewed product                   +1
Saved product                   +3
Added to cart                   +5
Purchased                       +10
Rated (1-5 stars)               ×2
Returned                        -5
Shared (social)                 +7
Tried on (AI)                   +8
Liked/disliked an AI suggestion +3/-2
StyleDNA tags                     Continuous
```

### 2. Model: Hybrid (Content-Based + Collaborative)

**Content-Based:** Given user's StyleDNA and feature vectors of products.

```
User Profile:
- style_tags: ["minimalist", "streetwear", "oversized"]
- color_prefs: ["black", "white", "navy"]
- body_type: "athletic"
- budget: "mid"
- occasion_prefs: ["casual", "running", "work"]

Product Features:
- style_tags: ["minimalist"]
- color: "black"
- size: ["S", "M", "L", "XL"]
- price: 89
- category: "Sneakers"
- popularity: 0.82

Matching algorithm:
  score = f(user_prefs, product_features) + weighted_trend_score
```

**Collaborative:** Given other users with similar StyleDNA and what they rated highly.

```
For user U:
1. Find top 100 users with most similar StyleDNA (euclidean distance on tag vectors)
2. Aggregation: What products did they love (rate ≥ 4) that U hasn't seen?
3. Filter: Is this product in stock, in U's size, in U's budget?
4. Blend with content-based score (e.g., 60% content, 40% collaborative)
```

### 3. Results

Top N products ranked by blended score → displayed in carousels, emails, push notifications.

## Where Recommendations Show Up

| Location | Type | Example |
|----------|------|---------|
| Home feed | Personalized product carousel | "New arrivals we think you love" |
| Try-On | Suggests matching items | "These sneakers complete the look" |
| Glow-Up | Recommends missing pieces | "Add a belt and watch" |
| Chat | Embedded product cards | "How about this blazer?" |
| Wardrobe | Suggests items to complete outfits | "You're missing a white tee for this look" |
| Seller dashboard | Upsell suggestions | "Your shopper might also love..." |
| Email campaign | Personalized picks | "This week's picks, picked for you" |
| Push notification | Time-sensitive, weather-aware | "It's raining. Here's your perfect rain coat." |

## Data Model

```ts
interface ProductFeatureVector {
  productId: UUID;
  styleTags: string[];
  color: string;
  pattern?: string;
  fabric?: string;
  priceBucket: 'budget' | 'mid' | 'premium' | 'luxury';
  sizeRange: string[];
  averageRating: number;
  reviewCount: number;
  trending: boolean;
  newArrival: boolean;
}

interface UserPreferenceVector {
  userId: UUID;
  styleTags: [string, number][]; // weighted
  colorPrefs: [string, number][]; // weighted by recency
  budgetBucket: 'budget' | 'mid' | 'premium' | 'luxury';
  bodyType?: string;
  occasionPrefs: [string, number][];
  sustainability: boolean;
  lastUpdated: Date;
}

interface Recommendation {
  productId: UUID;
  score: number; // 0-100
  reason: string; // "Matches your minimalist style and is the right color."
  evidence: { metric: string; value: string }[]; // why it was recommended
}
```

## Guardrails

- **No privacy breach:** Recommendations are not tied back to individual data at a per-user level publicly.
- **No addiction loops:** No "infinite scroll" of products that never leads to purchase. Recommendations are curated and have exit points (e.g., "You've seen everything for today").
- **Brand diversity:** No single brand dominates recommendations. Max 20% for any single brand in a feed.
- **Seasonal relevance:** Winter products are not recommended in summer, fabric-irrelevant products not matched to style.