# AI Systems

> The intelligence engine that powers FITORA's core value proposition.

---

## What Is This Section?

FITORA is an AI-native fashion platform. AI is not a bolt-on feature — it is the **underlying infrastructure** that makes style magic possible. This section documents how each AI system works, what models it uses, and how it is guarded.

## The FITORA AI Architecture

```
User Action
    │
    ▼
Intent Classification (Lightweight model or rules)
    │
    ├── Style Intelligence ───┐
    ├── Try-On Generation    ───┤
    ├── Glow-Up Analysis     ───┼──► Context Builder → Prompt Builder → LLM/Model → Guardrail → Parser → UI
    ├── Voice Interface      ───┤
    ├── Fashion Chat         ───┤
    ├── Product Discovery    ───┤
    └── Seller Support       ───┘
```

## Core AI Modules

| Module | Purpose | File |
|--------|---------|------|
| **`STYLE-STYLIST`** | Personal stylist intelligence based on StyleDNA | [`STYLE-STYLIST.md`](STYLE-STYLIST.md) |
| **`TRY-ON-MODEL`** | Generate Try-On imagery from user photos and products | [`TRY-ON-MODEL.md`](TRY-ON-MODEL.md) |
| **`GLOW-UP-INTELLIGENCE`** | Analyze user photos to suggest glow-up improvements | [`GLOW-UP-INTELLIGENCE.md`](GLOW-UP-INTELLIGENCE.md) |
| **`VOICE-ASSISTANT`** | Conversational voice interface for shopping | [`VOICE-ASSISTANT.md`](VOICE-ASSISTANT.md) |
| **`CAMERA-INTELLIGENCE`** | Live camera-based style suggestions and try-on | [`CAMERA-INTELLIGENCE.md`](CAMERA-INTELLIGENCE.md) |
| **`CHAT-SYSTEM`** | AI-powered fashion advice and support chat | [`CHAT-SYSTEM.md`](CHAT-SYSTEM.md) |
| **`SELLER-SUPPORT-AI`** | Help sellers with listings, SEO, and recommendations | [`SELLER-SUPPORT-AI.md`](SELLER-SUPPORT-AI.md) |
| **`RECOMMENDATION-ENGINE`** | Smart product recommendations based on StyleDNA | [`RECOMMENDATION-ENGINE.md`](RECOMMENDATION-ENGINE.md) |

## Shared Infrastructure

### `Guardrails`

Every AI output passes through a safety and quality layer. See [`GUARDRAILS.md`](GUARDRAILS.md) for the full spec.

### `ContextBuilder`

All AI interactions start by building a context:

```ts
// lib/ai/context-builder.ts
interface AIContext {
  userId: string;
  styleDna: StyleDNA;
  userSegments: string[]; // e.g., ['premium', 'streetwear']
  locale: string; // 'en-US', 'fr-FR'
  currentGoal: string; // e.g., 'find-outfit-for-date-night'
  recentInteractions: Interaction[]; // last 5 interactions
  currentPage: string;
}
```

### `PromptBuilder`

Converts context into a structured prompt for an AI model:

```ts
// lib/ai/prompt-builder.ts
function buildPrompt(context: AIContext, intent: string, content: any) {
  const base = PROMPTS[intent]; // Loaded from ops/prompts/
  const userContext = buildContextSummary(context);
  return `${base}

## Context
${userContext}

## Input
${JSON.stringify(content)}`;
}
```

### `ModelRouter`

Routes prompts to the appropriate model based on the task:

```
Style Intelligence (text)   → Claude (Anthropic)
Try-On Generation (image)   → Runway
Glow-Up Analysis            → Claude + Custom model
Voice STT                    → Whisper + Claude TTS
Camera Intelligence         → Gemini + Custom model
Chat                         → Claude
Seller Support               → Claude
Product Recommendations     → Claude + Hybrid filter
```

## Key Insights

1. **AI is infrastructure, not a feature.** It powers 8+ core user flows.
2. **Prompts are versioned.** Each prompt lives in `ops/prompts/` and is versioned.
3. **AI outputs are validated.** Every LLM response is schema-validated before touching the UI.
4. **AI acts on synthesized data.** Prompts include StyleDNA, user history, and intent.