# AI Guardrails

> Safety, quality, and constraint system for all AI outputs.

---

## Purpose

Prevent bad outcomes: inappropriate images, hallucinated products, harmful styling advice, or privacy violations. Every AI module enforces these guardrails before returning to the user.

## Content Safety

### Level 1: Input Washing

- **Image uploads:** Moderation API (or Gemini vision check) rejects inappropriate content before processing.
- **Text input:** Regex + model flagging for hate, harassment, toxicity, or NSFW references.
- **URL inputs:** Allowlist for domains. No arbitrary fetch from user-controlled URLs.

### Level 2: Prompt Injection Protection

- User input is interpolated into prompts using escaped templates.
- System role enforces behavior boundaries.
- No recursive/chain-of-thought exposure to the user.

### Level 3: Output Content Moderation

- All AI-generated content (text + images) is passed through a content filter.
- Detects: NSFW, violence, self-harm, politics, etc.
- Failure rate tracked per AI module. Alerting on >0.1% false positive rate.

## Quality Guardrails

### Response Structure

- **Typed outputs:** Every AI module returns a Zod schema. No free text for structured data.
- **Max token limits:** Strict ceiling per module (e.g., chat: 4000, Try-On prompt: 2000).
- **Error handling:** AI failures return user-friendly defaults, not raw errors.

```ts
// Pattern for AI response handling
async function handleAIResponse<T>(raw: any, schema: z.Schema<T>): T {
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    logGuardrailFailure('parse_error', raw);
    return getFallbackResponse(schema); // Graceful degradation
  }
  return parsed.data;
}
```

## Style Advice Guardrails

- **Body positivity:** AI never suggests "you should lose weight" or anything similar.
- **Cultural sensitivity:** Suggestions respect user-stated cultural and religious norms.
- **Budget awareness:** Never suggest items wildly outside the user's stated budget range.
- **Age appropriateness:** Content and suggestions fit the user's stated age group.
- **Privacy:** AI never suggests sharing user photos or data with the AI beyond the current session.

## Cost Guardrails

- **Token budget:** Per-request and per-user daily/monthly limits.
- **Image generation:** Max resolution, max per user, max per minute.
- **Rate limiting:** Per-user AI calls throttled based on subscription tier.
- **Fail fast:** If a user hits their limit, the UI indicates this immediately, not on the next call.

## Guardrail Checklist

| Module | Content Safety | Quality | Style | Cost | Notes |
|--------|---------------|---------|-------|------|-------|
| Style Stylist | Yes | Yes | Yes | Yes | Body-positive only |
| Try-On Gen | Yes (image) | Yes | N/A | Yes | Moderation on both input & output photos |
| Glow-Up | Yes (image) | Yes | Yes | Yes | Never body-negative |
| Voice | Yes (audio) | Yes | N/A | Yes | STT → text filter → TTS |
| Camera | Yes (image) | Yes | Yes | Yes | Privacy: processing only |
| Chat | Yes | Yes | N/A | Yes | Web search enabled, but filtered |
| Seller AI | Yes | Yes | N/A | Yes | No pricing advice, no legal opinion |
| Recommendations | Yes | Yes | Yes | Yes | Budget + StyleDNA match enforced |
