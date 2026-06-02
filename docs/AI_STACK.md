# AI Stack Architecture & Tradeoffs

**Date:** Sunday, May 31, 2026

## Current State
The codebase only contains empty TypeScript interfaces in `lib/ai/gateway.ts` and `lib/ai/types.ts`. The actual AI implementation is zero.

## Proposed AI Stack Architecture

### 1. The Gateway (`lib/ai/gateway.ts`)
The Gateway must use the `@ai-sdk/core` (Vercel AI SDK). 
- **Why:** It abstracts away provider-specific APIs (Anthropic vs. OpenAI) and provides built-in streaming, Zod schema validation, and tool-calling (Function Calling).

### 2. Provider Routing Strategy
*   **Intent Classification:** `google/gemini-1.5-flash`
    *   **Why:** Cheapest and fastest. Use it to decide if the user is asking for styling advice, wanting to try something on, or just chatting.
*   **AURA Styling Brain:** `anthropic/claude-3.5-sonnet`
    *   **Why:** Claude is objectively better at nuanced, empathetic, and complex reasoning (psychological fashion advice) than GPT-4o. It follows the "No Body Shaming" system prompts more rigidly.
*   **Wardrobe Ingestion (Vision):** `openai/gpt-4o` or `google/gemini-1.5-pro`
    *   **Why:** When a user uploads a photo of a jacket, the vision model must extract `{color, fabric, cut, style_tags}` and return pure JSON.
*   **Virtual Try-On (Image Gen):** `replicate` (hosting custom Flux or Stable Diffusion 3) or `runwayml`
    *   **Why:** OpenAI's DALL-E 3 is too stylized and heavily guardrailed for realistic virtual try-on composites.

## Tradeoffs & Cost Analysis

| Component | Provider | Est. Latency | Est. Cost per 1k requests | Tradeoff |
| :--- | :--- | :--- | :--- | :--- |
| Intent Routing | Gemini Flash | ~200ms | < $0.05 | May misclassify complex prompts. |
| AURA Chat (Text) | Claude 3.5 Sonnet | ~800ms | ~$3.00 | More expensive, but necessary for brand voice. |
| Vision Ingestion | GPT-4o | ~1.5s | ~$5.00 | Slowest part of onboarding. |
| Virtual Try-On | Replicate (SD) | 5s - 15s | ~$30.00 | Massive cost. **Must be heavily rate-limited.** |

## Scalability Risks
1. **Try-On Compute Abuse:** If a viral TikTok sends 100,000 users to the app to do a free try-on, you will instantly incur $3,000 in Replicate costs without capturing revenue. 
   - **Mitigation:** Implement strict Upstash Redis rate limiting. Limit Free users to 3 Try-Ons total, not daily.
2. **Context Window Bloat:** Sending the user's entire digital wardrobe to Claude for every message is mathematically unsustainable.
   - **Mitigation:** Use `pgvector` to do a semantic search of their wardrobe FIRST. "User wants a jacket for a date." -> Vector search database for jackets -> Pass only the top 5 jackets to Claude as context.
