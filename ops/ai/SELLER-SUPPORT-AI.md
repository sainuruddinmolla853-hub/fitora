# Seller Support AI

> Empowering FITORA sellers with intelligent tools for success.

---

## Overview

The Seller Support AI helps FITORA marketplace sellers optimize their storefronts, create compelling product listings, analyze performance, and grow their businesses. It's an AI-powered co-pilot inside the seller dashboard.

## User Story

> "I'm a new clothing boutique on FITORA. How do I get people to buy my products? My photos don't look as good as Zara's."

## Architecture

### AI Modules

#### 1. **Listing Optimizer**

- **Input:** Seller's raw product photo, rough description, price
- **Output:** AI-optimized: title, description, keywords, suggested categories, suggested price, image enhancement tips

```
Photo Upload
    │
    ├── AI recognizes: "Cotton blend crew-neck t-shirt, dusty rose"
    │
    ├── Generated listing:
    │   ├── Title: "Premium Dusty Rose Crew-Neck Tee — Soft Cotton Blend"
    │   ├── Description: "This is not your basic t-shirt..."
    │   ├── SEO Keywords: ["dusty rose tee", "soft cotton", "casual top", "everyday shirt"]
    │   ├── Category: "Women > Tops > Tees"
    │   └── Suggested price: $48 (based on market analysis)
    │
    └── Guidance:
        ├── "Consider modeling it for lifestyle shots"
        └── "Add a flat-lay image with accessories to boost conversion"
```

#### 2. **Performance Analyst**

- **Input:** Seller's sales, product views, conversion rates
- **Output:** Actionable insights: "Your A-Line skirts have 2x the conversion rate. Consider adding more."

#### 3. **Pricing Advisor**

- **Input:** Product type, market data, competitor analysis (if available), seller's cost
- **Output:** Recommended price range, sales strategy: "Price at $58 for 30% margin. Given your views, a 10% flash sale would drive quick conversion."

**Guardrails for Pricing Advisor:**
- Never provides legal, financial, or tax advice.
- "Margin" is an estimate based on cost inputs, not accounting.
- Seller decisions involve human judgment; AI is a guide only.

#### 4. **Customer Interaction AI**

- Drafts responses to customer questions (with human review before sending).
- Flags negative sentiment or potential chargeback risk.
- Suggested response templates. Human approves.

#### 5. **Inventory Assistant**

- Predicts stock-outs and suggests restock thresholds: "Your XL black jeans are trending and will run out in 3 days."
- Suggests cross-selling opportunities: "Users buying your cargo pants also buy these chain belts."

## Guardrails

- **No unfair competition:** AI suggestions are anonymized and based on own store data, not competitor spy data.
- **Transparency:** AI-generated content is labeled as "AI-suggested." Seller must approve before publishing.
- **No financial advice:** AI suggests pricing, not legal or financial counsel.
- **Privacy:** Customer data shared with AI is anonymized and not tied back to individuals.

## Key Files

```
lib/ai/seller-listing-optimizer.ts        # Listing SEO + optimization
lib/ai/seller-performance-analyst.ts     # Store analytics AI
lib/ai/seller-pricing-advisor.ts           # Price optimization
lib/ai/seller-support.ts                   # Customer interaction
lib/ai/seller-inventory-assistant.ts       # Stock level predictions
ops/prompts/seller-support.md              # Prompts for all seller AI modules
```