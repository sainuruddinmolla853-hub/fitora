# Voice Fashion Assistant

> Hands-free, conversational AI for fashion discovery and shopping.

---

## Overview

The Voice Fashion Assistant lets users shop and explore entirely hands-free. Users speak to FITORA like a smart stylist, asking questions, getting outfit advice, and ordering — all via voice.

## User Story

> "Hey FITORA, I need a dress for a summer wedding. I prefer floral prints, and my budget is around $150. What do you have?"

## Architecture

### User Input

- **Audio:** User speaks via microphone (mobile app, web)
- **Wake word / tap:** User activates voice mode via tap on the floating mic or wake word on mobile

### AI Pipeline

1. **Speech-to-Text (STT)**
   - **Whisper API (OpenAI)** for transcription
   - Or **Web Speech API** (client-side, no latency, less accurate)
   - Converts audio to: "I need a dress for a summer wedding..."

2. **Intent Classification**
   - Parse: "dress for summer wedding" → occasion: summer/wedding
   - Parse: "floral prints" → preference: pattern: floral
   - Parse: "budget $150" → budget: $150
   - Parse: "what do you have?" → request: product_search
   - Classify intent: `product_search` (not `style_advice` or `order_status`)

3. **AI Nurse (Backend)**
   - Convert parsed intent + entitiesinto a structured request
   ```json
   {
     "intent": "product_search",
     "entities": {
       "occasion": "summer wedding",
       "preference": {"pattern": "floral"},
       "budget": 150,
       "currency": "USD",
       "product_type": "dress",
       "fit_preference": "any" // user didn't specify, ask
     }
   }
   ```

4. **Query Execution**
   - If product search: query products table for floral dresses <$150, then rank by StyleDNA
   - If style advice: call Style Stylist AI
   - If order status: query orders table

5. **Response Synthesis (Text-to-Speech + UI)**
   - Generate natural language response: "I found 12 floral dresses under $150 that would be perfect for a summer wedding."
   - Convert to audio (TTS) via ElevenLabs / ElevenLabs API
   - Render results in UI: product cards with [Add to Cart] [Try On] [Chat]

## Data Flow

```
User speaks → Whisper STT → Claude API (intent + response) → ElevenLabs TTS → User hears response
              │                                 │
              ↓                                 ↓
       Intent Classification          Product/Action Query
              │                                 │
              └─────── Context Builder ←──────┘
                         │
                         ↓
                Prompt Builder → Claude → Natural Language Response
```

## State Machine (Voice Mode)

The voice assistant operates as a finite state machine to manage context:

```
[IDLE] → User taps mic → [LISTENING] → Speech detected → [PROCESSING]
                                                               │
                                                               ↓
                       [RESPONDING] ← TTS starts ← [AI_THINKING]
                                                               │
                                                               ↓
                           [IDLE] ← User dismisses or new query
```

## Data Model

```ts
interface VoiceSession {
  id: UUID;
  userId: UUID;
  startedAt: Date;
  endedAt?: Date;
  totalTurns: number;
  transcriptHistory: VoiceTurn[];
  sessionState: 'listening' | 'processing' | 'ai_thinking' | 'responding' | 'idle';
  isHandsFree: boolean; // true = wake word active, false = manual activation
  deviceType: 'web' | 'ios' | 'android';
}

interface VoiceTurn {
  id: UUID;
  role: 'user' | 'ai';
  text: string;
  timestamp: Date;
  audioUrl?: string;
  action?: string; // 'search_products', 'add_to_cart', 'view_outfit'
}
```

## Guardrails

- **Voice-only on HTTPS:** No voice API on HTTP. Microphone permissions required.
- **No accidental wake words:** Wake word is "Hey FITORA" (configurable), not generic.
- **Context awareness:** Don't show images if the user is driving. Use voice-only mode with TTS confirmation.
- **Privacy:** Voice recordings are transcribed and deleted. No audio is retained beyond the current session unless the user explicitly opts in.
- **Accessibility:** Voice mode must always have a text fallback and a visual equivalent.