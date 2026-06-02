# Cloud & Infrastructure Cost Analysis

**Date:** Sunday, May 31, 2026

To operate FITORA as a highly scalable, AI-native platform, unit economics must be modeled from Day 1. The margins in SaaS are 80%+. The margins in "AI Wrapper" apps can quickly invert to negative if compute is not optimized.

## Projected Monthly Infrastructure Costs (MVP Stage: 10,000 MAU)

### 1. Vercel (Frontend & Edge Functions)
- **Tier:** Pro
- **Cost:** $20/user + data overages. ~$50/month.
- **Why:** Next.js App Router optimization, Edge caching for marketing pages.

### 2. Supabase (Database, Auth, Storage, Realtime)
- **Tier:** Pro
- **Cost:** $25/month + $0.0125/GB for extra storage.
- **Why:** The user upload volume (Wardrobe photos) will consume storage fast. Vector queries (`pgvector`) require higher compute instances if queries aren't cached. Estimated actual cost: ~$60/month.

### 3. Upstash (Redis for Caching & Rate Limiting)
- **Tier:** Pay as you go
- **Cost:** ~$10/month.
- **Why:** Critical for preventing AI API abuse.

### 4. AI Inference (The Major Cost Center)

*Assumption: 10,000 MAU doing 5 chats and 2 Try-Ons per month.*

*   **Text/Chat (Claude 3.5 Sonnet / GPT-4o):**
    *   10,000 users * 5 chats * ~1000 tokens per chat.
    *   Total: ~50M tokens.
    *   Cost: ~$150/month.
*   **Vision Ingestion (GPT-4o Vision):**
    *   10,000 users * 5 new wardrobe items.
    *   Total: 50,000 images analyzed.
    *   Cost: ~$250/month.
*   **Image Generation / Try-On (Replicate/Runway):**
    *   10,000 users * 2 Try-Ons = 20,000 generations.
    *   At $0.02 - $0.03 per generation.
    *   Cost: ~$600/month.

### Total MVP Estimated Run Rate: ~$1,120 / month

## The Unit Economic Threat
Your Cost of Goods Sold (COGS) for a Free user is roughly $0.10/month.
If conversion to Pro ($5/month) is 2%, your revenue is $1000/month on 10,000 MAUs.
**At 2% conversion, you are losing money ($1,120 COGS vs $1,000 Revenue).**

### How to Fix It
1.  **Reduce Vision Costs:** Do not use GPT-4o for wardrobe ingestion. Use an open-source model hosted on a cheap Replicate endpoint or Gemini Flash 1.5, which is aggressively cheaper for image analysis.
2.  **Watermark + Delay for Free Tier:** Free tier Try-Ons must be placed in a queue (lower priority compute) and heavily watermarked.
3.  **Aggressive Cache:** Use Upstash to cache outfit recommendations. If two users with similar StyleDNAs ask for a "summer wedding outfit", serve the second user the cached response. Cost = $0.
