# Context Management

> How FITORA's AI systems assemble, compress, and manage context for every user interaction.

---

## The Context Problem

AI models have a limited context window. FITORA needs to send rich, personalized context without exceeding limits or losing nuance. Context management is the art of packing the right information into the smallest, most impactful prompt possible.

## Context Architecture

### 1. User Profile Context (Base Layer)

```ts
interface UserProfileContext {
  styleDna: StyleDNA;                        // extracted at registration
  preferences: UserPreferences;               // language, currency, notifications
  bodyType?: BodyTypeData;                  // opt-in only
  budgetRange: PriceRange;                   // default from usage, user-editable
  loyaltyTier: 'free' | 'premium' | 'pro';  // from subscription
}
```

This context is loaded once per session and cached in Redis (TTL: 5 minutes). It doesn't change mid-conversation.

### 2. Interaction History (Dynamic Layer)

```ts
interface InteractionContext {
  recentMessages: ChatMessage[];            // last N messages (sliding window)
  recentOutfits: Outfit[];                 // last 5 created or saved
  recentProducts: ProductView[];           // last 10 products viewed/tried-on
  currentAction: string;                   // what the user is doing right now
  currentPage: string;                     // /wardrobe, /tryon, /shop
  recentIntent: string;                    // the latest classified intent
}
```

This is built fresh for every AI call.

### 3. Real-Time Context (Ephemeral Layer)

```ts
interface RealTimeContext {
  deviceType: 'web' | 'mobile' | 'tablet';   
  location?: GeoPoint;                      // for weather, local trends
  currentWeather?: Weather;                 // for outfit advice
  timeOfDay: string;                        // 'morning', 'afternoon', 'evening'
  isWeekend: boolean;                       // weekend vs weeknight vibes
}
```

### 4. System Context (Static Layer)

```ts
interface SystemContext {
  currentDate: string;                      // "2026-05-23"
  currentSeason: string;                   // "spring"
  trendingStyles: string[];                  // "parisian chic", "streetwear revival"
  systemPromptVersion: string;               // "v1.2.0"
  systemRules: string[];                   // global guardrails
}
```

## Context Compression

When context window is tight, we compress by priority:

```
Priority 1 (Always included)
  ├── System context
  ├── User profile context (summarized)
  └── Current user message/intent

Priority 2 (Included if space)
  ├── Last 3 messages
  └── Recent activity (scored by relevance)

Priority 3 (Included if space)
  ├── Full interaction history (older messages, summarized)
  └── Older style preferences

Priority 4 (Included if space)
  └── Historical data (older products, outfits, etc., summarized)
```

## Context Caching

```
User logs in
  │
  ├── Fetch full profile (Supabase) → cache in Redis (5 min TTL)
  ├── Fetch recent messages (Supabase) → cache for current session
  └── Build context summary → store in-memory on edge

During session
  │
  ├── Every 5 calls: refresh recent messages from DB
  └── Every product interaction: update recent products cache

Session ends / user leaves
  │
  ├── Clear ephemeral context (weather, location, etc.)
  └── Keep interaction history in Supabase (for next session)
```

## Context Evolution

As the user uses FITORA more, their context grows. We handle this by:

1. **Summarization:** Older interactions are summarized into a few key sentences rather than raw messages.
2. **Summarization of summarized:** After 30 days, daily summaries are batched into a monthly summary.
3. **Drift detection:** If a user's StyleDNA changes significantly (e.g., they mark "minimalist" as a new style), the system updates the cached context immediately.

## Data Model

```ts
interface AIContext {
  userId: UUID;
  profile: SummarizedUserProfile;
  interactionSummary: InteractionSummary;
  realTime: RealTimeContext;
  system: SystemContext;
}

interface SummarizedUserProfile {
  styleDNA: string; // "warm undertone, pref: minimalist/bold, budget: mid"
  knownBodyType?: string; // opt-in
  preferences: string; // "notifications on, dark mode, en-US"
}
```