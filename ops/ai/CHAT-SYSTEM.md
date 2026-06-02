# Chat System

> Conversational fashion intelligence that feels like texting a best friend.

---

## Overview

The Fashion Chat is a text-based interface where users can ask anything fashion-related. It acts as a general-purpose AI fashion advisor, capable of answering style questions, finding products, building outfits, and providing confidence boosts.

## User Story

> "I have a date tonight and my date is 6 inches taller than me. What shoes should I wear? Also, what if it gets cold later?"

## Architecture

### Message Flow

```
User sends message in chat
    │
    ▼
Client Component captures message + appends to list
    │
    ▼
Server Action: processChatMessage(message, conversationId, userId)
    │
    ├── Retrieving context (supabase)
    │   ├── User's StyleDNA
    │   ├── Past conversation (last 5 messages + 5 outfit context)
    │   ├── Recent activity (viewed products, saved items)
    │   └── Season + weather (if location shared)
    │
    ├── Build prompt (ops/prompts/chat-system.md)
    │   ├── System role: "You are an expert personal stylist..."
    │   ├── Context section: StyleDNA, preferences, recent activity
    │   ├── User message history (last 5 turns)
    │   └── current message
    │
    ├── Send to Claude ( streaming via edge function)
    │   ├── Returns text stream
    │   └── Returns JSON for actions
    │
    └── Parse response
        ├── Validate with Zod
        ├── Check guardrails
        └── Return to client (streamed)

    │
    ▼
Client Component
    ├── Processes stream (React Suspense + StreamingText)
    ├── Renders message bubble (markdown supported)
    ├── Embeds interactive widgets (product cards, outfit previews)
    └── Logs: chat.message.sent, chat.response.received
```

## Context Builder (Chat Mode)

The context is crucial. Without it, the AI is generic. With it, the AI feels psychic.

```ts
function buildChatContext(userId: string) {
  return {
    userId,
    styleDna: getStyleDna(userId),
    recentOutfits: getRecentOutfits(userId, 5),
    savedProducts: getSavedProducts(userId, 10),
    currentSeason: getCurrentSeason(),
    currentWeather: getCurrentWeather(userId), // if location shared
    bodyType: getBodyType(userId, { requireConsent: true }), // opt-in
    budget: getBudgetRange(userId),
    recentActivity: getRecentActivity(userId, 10), // viewed products, try-ons
    conversationSummary: getConversationSummary(conversationId), // "User is shopping for a date"
  };
}
```

## Interactive Elements in Chat

The AI's text response can include "widgets" — interactive components that render in the chat stream.

```
--- AI Text Response ---
"For a chilly evening date, I'd recommend the Cashmere Blazer ($120) in navy. 
It gives you height while being warm enough to handle a 55°F evening."

--- Interactive Widget ---
[Cashmere Blazer - $120]
[Image] Navy | Size M | [Add to Cart] [Try On Me]

--- AI Text Response (continues) ---
"Pair it with your slim black jeans and a light grey t-shirt. Looks great on you."

--- Interactive Widget ---
[Outfit Preview Widget]
[Items: Blazer | Jeans | T-shirt]
```

## Guardrails

- **Context limits:** Truncate old messages if context window is exceeded.
- **Sensitive topics:** If the user asks about body image, weight, or health — the AI pivots to style and confidence, never medical advice.
- **Shopping bias:** AI may show ads for products, but only those relevant and budget-aware.
- **Conversational tone:** Always positive, never clinical. "What if we tried..." not "You should."
- **Fallback:** If AI doesn't know, it asks for clarification rather than hallucinating: "I don't have that exact information, but here's what I know..."

## Data Model

```ts
interface ChatConversation {
  id: UUID;
  userId: UUID;
  startedAt: Date;
  contextSnapshot: StyleDNA; // Snapshot at start of conversation
  isActive: boolean;
  turnCount: number;
}

interface ChatMessage {
  id: UUID;
  conversationId: UUID;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt: Date;
  actions?: ChatAction[]; // embedded product cards, outfit links, etc.
  metadata?: any; // AI model used, token count, etc.
}

interface ChatAction {
  type: 'product_link' | 'outfit_preview' | 'try_on' | 'add_to_cart' | 'save_item';
  targetId: UUID;
  displayText: string;
}
```