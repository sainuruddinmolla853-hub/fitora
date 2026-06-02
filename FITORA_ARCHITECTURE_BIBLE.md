# FITORA Architecture Bible

> The complete technical blueprint for a global-scalable, modular, AI-native fashion intelligence platform. This document is the canonical reference for every engineering decision, from the first line of code to the billionth user.
>
> **Severance:** All technology decisions are made with the assumption that FITORA will serve 100M+ users. There is no "we can fix it later." There is only "build it right the first time."

---

# PART I: FUNDAMENTALS

## 1. System Architecture

### High-Level System Diagram

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         PRESENTATION LAYER                              │
│  ┌──────────────────┐  ┌──────────────────┐  ┌───────────────────────┐  │
│  │   Next.js 15     │  │   Next.js 15     │  │    Next.js 15       │  │
│  │   (Marketing)     │  │   (App Router)    │  │   (Partner Portal)  │  │
│  │                  │  │                  │  │                     │  │
│  │  - Landing       │  │  - Dashboard     │  │  - Seller Dashboard │  │
│  │  - About         │  │  - Wardrobe      │  │  - Analytics        │  │
│  │  - Pricing       │  │  - AI Chat       │  │  - Order Mgmt       │  │
│  └──────────┬───────┘  └──────────┬───────┘  └──────────┬──────────┘  │
│             │                     │                     │               │
│             └─────────────────────┴─────────────────────┘               │
│                           Vercel Edge                                 │
├───────────────────────────────────────────────────────────────────────┤
│                         AUTH LAYER                                    │
│         ┌───────────────────────────────────────────────────┐          │
│         │              Supabase Auth (PKCE)                 │          │
│         │   - OAuth (Google, Apple, Twitter)               │          │
│         │   - Email/Password (bcrypt)                        │         │
│         │   - Magic Links                                    │          │
│         │   - JWT + Refresh Token Rotation                   │          │
│         └──────────────┬────────────────────────────────────┘          │
├──────────────────────────┼────────────────────────────────────────────┤
│                     API LAYER                                           │
│  ┌────────────────────────────────────────────────────────────────┐     │
│  │                    Next.js Server Actions / Edge Functions     │     │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐         │     │
│  │  │ Stylist  │ │ Try-On   │ │ Chat     │ │ Commerce │         │     │
│  │  │ API      │ │ API      │ │ API      │ │ API      │         │     │
│  │  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘         │     │
│  └───────┼────────────┼────────────┼────────────┼────────────────┘     │
│          └────────────┴────────────┴────────────┘                      │
├────────────────────────────────────────────────────────────────────────┤
│                      SERVICE LAYER                                     │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐     │
│  │  AI      │ │  AI      │ │  AI      │ │  AI      │ │  AI      │     │
│  │ Stylist  │ │ Try-On   │ │ Chat     │ │ Voice    │ │ Camera   │     │
│  │ Service  │ │ Service  │ │ Service  │ │ Service  │ │ Service  │     │
│  └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘ └────┬─────┘     │
│       └────────────┴────────────┼────────────┴────────────┘            │
│                                 │                                      │
│                    ┌────────────┴────────────┐                       │
│                    │     ModelRouter        │                       │
│                    │  (Claude / GPT-4o /     │                       │
│                    │   Gemini / Runway)      │                       │
│                    └────────────┬────────────┘                       │
├─────────────────────────────────┼─────────────────────────────────────┤
│                                 │                                      │
│                          DATA LAYER                                    │
│  ┌──────────────────────┐ ┌──────────────────────┐ ┌────────────────┐  │
│  │   Supabase /         │ │   Redis (Upstash)    │ │  AI Context    │  │
│  │   PostgreSQL         │ │                      │ │  Store         │  │
│  │                      │ │   - Session cache    │ │  (Supabase     │  │
│  │   - Profiles         │ │   - Rate limiting    │ │   Vector DB)   │  │
│  │   - StyleDNAs        │ │   - AI response      │ │                │  │
│  │   - Wardrobes        │ │     cache            │ │   - Embeddings │  │
│  │   - Orders           │ │   - Pub/sub          │ │   - Similarity │  │
│  │   - Products           │ │                      │ │     Search     │  │
│  │   - Social             │ │                      │ │                │  │
│  │                      │ │                      │ │                │  │
│  └──────────────────────┘ └──────────────────────┘ └────────────────┘  │
│                                                                        │
│  ┌──────────────────────┐ ┌──────────────────────┐                      │
│  │   Supabase           │ │   External APIs      │                      │
│  │   Storage            │ │                      │                      │
│  │                      │ │   - Stripe           │                      │
│  │   - Avatars          │ │   - Anthropic        │                      │
│  │   - Try-On Images    │ │   - Runway           │                      │
│  │   - Product Images   │ │   - Sendgrid         │                      │
│  │   - Social Media     │ │   - Twilio           │                      │
│  └──────────────────────┘ └──────────────────────┘                      │
└────────────────────────────────────────────────────────────────────────┘
```

---

# PART II: MODULAR STRUCTURE

## 2. The Module System

```
fitora/
│
├── app/                        # Next.js App Router (Routes + Pages)
│   ├── (marketing)/             # Public pages (no auth)
│   │   ├── page.tsx             # Landing page
│   │   ├── about/page.tsx       # About
│   │   └── pricing/page.tsx     # Pricing
│   │
│   ├── (app)/                   # Authenticated app shell
│   │   ├── layout.tsx             # App layout (sidebar + nav)
│   │   ├── dashboard/page.tsx     # Home / AI Feed
│   │   ├── wardrobe/page.tsx      # My Wardrobe
│   │   ├── outfits/page.tsx       # My Outfits
│   │   ├── saved/page.tsx         # Saved Items
│   │   ├── tryon/page.tsx         # AI Try-On
│   │   ├── style-dna/page.tsx     # My StyleDNA
│   │   ├── chat/page.tsx          # AI Chat
│   │   ├── shop/page.tsx          # Product Catalog
│   │   ├── profile/page.tsx       # User Profile
│   │   └── orders/page.tsx        # Order History
│   │
│   ├── (auth)/                  # Auth flows
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── onboarding/page.tsx    # StyleDNA Quiz
│   │
│   ├── (partner)/               # Seller portal
│   │   ├── dashboard/page.tsx
│   │   └── products/page.tsx
│   │
│   └── api/                     # Edge API Routes (if any)
│       └── v1/
│           └── webhook/
│               └── stripe/route.ts
│
├── components/                  # UI Components (Atomic Design)
│   ├── ui/                      # shadcn/ui primitives (atoms)
│   ├── molecules/               # Compositions (molecules)
│   ├── organisms/               # Domain-specific (organisms)
│   └── layout/                  # Structural (Nav, Sidebar, Footer)
│
├── lib/                         # Core Logic (The Brain)
│   ├── ai/                      # AI Infrastructure
│   ├── api/                     # API Clients & Fetchers
│   ├── hooks/                   # Custom React Hooks
│   ├── store/                   # Zustand Stores
│   ├── types/                   # TypeScript Types
│   ├── utils/                   # Pure Utility Functions
│   └── constants/               # Global Constants
│
├── ops/                         # Project Operating System
│   └── (full documentation)
│
├── supabase/
│   └── migrations/              # Database Migrations
│       ├── 00001_create_profiles.sql
│       ├── 00002_create_style_dna.sql
│       └── ...
│
└── public/                      # Static Assets
    └── images/
```

## 3. Feature Boundaries

Every feature is a **self-contained module** that communicates with other features through well-defined interfaces.

### The Boundary Rule
```
Feature A must never:
  - Import a component from Feature B
  - Call a database function from Feature B
  - Know the internal data structure of Feature B
```

### Feature Communication
Features communicate through:
1. **Shared Types** (`lib/types/`)
2. **API Client** (`lib/api/`)
3. **Zustand Stores** (`lib/store/`)
4. **Server Actions** (`app/api/` or direct Server Actions)

---

# PART III: STATE MANAGEMENT

## 4. The State Doctrine

FITORA enforces a strict, no-exceptions state management strategy:

| State Type | Source of Truth | Tool | Example |
|---|---|---|---|
| **Server State** | Supabase (PostgreSQL) | Server Actions + Realtime | User profile, outfits, orders |
| **Client Global** | Zustand | `create()` | Cart, UI preferences, auth token |
| **Client Local** | React `useState` | `useState()` | Form input, modal open/close |
| **Derived State** | Computed | Selector function | Cart total, filtered list |

## 5. Zustand Store Architecture

```typescript
// lib/store/useCartStore.ts
import { create } from 'zustand'

interface CartItem {
  productId: string
  quantity: number
  size: string
  color: string
}

interface CartState {
  items: CartItem[]
  isOpen: boolean
  
  // Actions
  addItem: (item: CartItem) => void
  removeItem: (productId: string) => void
  updateQuantity: (productId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  
  // Selectors (computed)
  totalItems: () => number
  totalPrice: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isOpen: false,
  
  addItem: (item) => set((state) => ({
    items: [...state.items, item]
  })),
  
  removeItem: (productId) => set((state) => ({
    items: state.items.filter((i) => i.productId !== productId)
  })),
  
  updateQuantity: (productId, quantity) => set((state) => ({
    items: state.items.map((i) =>
      i.productId === productId ? { ...i, quantity } : i
    )
  })),
  
  clearCart: () => set({ items: [] }),
  
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
  
  totalItems: () => get().items.reduce((acc, i) => acc + i.quantity, 0),
  
  totalPrice: () => get().items.reduce((acc, i) => acc + (i.price * i.quantity), 0)
}))
```

### Store Separation
Create one Zustand store per domain:
- `useAuthStore` — Auth state, user session
- `useCartStore` — Shopping cart
- `useWardrobeStore` — Wardrobe items
- `useAIChatStore` — Chat messages, AI state
- `useUIStore` — Theme, sidebar, modals

**NEVER** create a single, monolithic `useAppStore`.

---

# PART IV: AUTHENTICATION

## 6. Auth Architecture

### Authentication Flow
```
User initiates login
    │
    ├─→ OAuth (Google/Apple) → Redirect to Provider → Callback → Create/Update Profile → JWT Cookie
    │
    ├─→ Email/Password → Supabase Auth → JWT Cookie
    │
    └─→ Magic Link → Send Email → Click Link → Verify Token → JWT Cookie
```

### The Auth Triad
| Component | Purpose | File |
|---|---|---|
| **Middleware** (`middleware.ts`) | Gatekeeper: intercepts every request, checks session, enforces routes | `middleware.ts` |
| **AuthProvider** | Client-side auth state, session listener | `lib/supabase/auth-provider.tsx` |
| **Server Actions** | Server-side auth, data mutations | `lib/supabase/server.ts` |

### The Auth Cookie
- Supabase Auth uses **httpOnly, Secure, SameSite cookies**.
- Never store the raw JWT in `localStorage`.
- The `refresh_token` is stored server-side in Supabase.
- `access_token` lifetime: 1 hour (default).
- `refresh_token` rotation: **enabled** (security best practice).

### Row-Level Security (RLS)
Every table has RLS policies. Every API call respects them.

```sql
-- Example: Users can only read their own profile
CREATE POLICY "Users can read own profile"
ON profiles FOR SELECT
USING (auth.uid() = id);

-- Example: Users can only update their own profile
CREATE POLICY "Users can update own profile"
ON profiles FOR UPDATE
USING (auth.uid() = id);
```

---

# PART V: DASHBOARD ARCHITECTURE

## 7. Dashboard as a State Machine

The dashboard is not a static page. It is a stateful, reactive surface that adapts to the user.

### Dashboard States
```typescript
// Dashboard is a state machine
type DashboardState = 
  | 'loading'         // Fetching user data, StyleDNA, initial AI suggestion
  | 'onboarding'      // First-time user, show StyleDNA quiz
  | 'empty-wardrobe'  // User has no items, prompt to upload
  | 'feed'            // Normal state: show AI-generated outfit feed
  | 'event-styling'   // User has an event, show event-specific suggestions
  | 'trending'        // Show trending looks, community content
```

### Dashboard Data Flow
```
User visits /dashboard
    │
    ├── Server Component: Fetch user session
    ├── Server Component: Fetch user profile (StyleDNA, preferences)
    ├── Server Component: Fetch AI "Outfit of the Day"
    ├── Client Component: Hydrate Zustand store (cart, UI state)
    └── AI Chat: Pre-load last 5 messages
```

---

# PART VI: ECOMMERCE ARCHITECTURE

## 8. Ecommerce Data Flow

### The Purchase Journey (State Machine)
```
[Browse] → [Product Detail] → [Add to Cart] → [Checkout] → [Payment] → [Order Confirmation]
```

### Order Lifecycle
```typescript
// Order state machine
type OrderStatus = 
  | 'pending'          // Order created, awaiting payment
  | 'payment_failed'   // Payment declined
  | 'paid'             // Payment successful
  | 'processing'       // Order being prepared by seller
  | 'shipped'          // Tracking number generated
  | 'delivered'        // Package arrived
  | 'return_requested' // User initiated return
  | 'returned'         // Return completed, refund issued
  | 'cancelled'        // Order cancelled by user or system
```

---

# PART VII: AI ORCHESTRATION

## 9. AI Architecture: The Orchestrator

```
User Action (e.g., "What should I wear for a date tonight?")
    │
    └── AI Gateway (`lib/ai/gateway.ts`)
        │
        ├── Intent Classification (Fast, cheap model: GPT-3.5 / Gemini Flash)
        │       └── Intent: "outfit-styling" | "product-search" | "general-chat"
        │
        ├── Context Builder (`lib/ai/context/`
        │       ├── Fetch user's StyleDNA
        │       ├── Fetch wardrobe items
        │       ├── Fetch conversation history
        │       └── Fetch current context (weather, time, events)
        │
        ├── Prompt Selection (Based on Intent)
        │       └── Select prompt template from `lib/ai/prompts/`
        │
        ├── Model Routing (Based on task complexity)
        │       ├── Complex reasoning → Claude (Anthropic)
        │       ├── General chat / summarization → GPT-4o (OpenAI)
        │       ├── High-volume formatting → Gemini Flash (Google)
        │       └── Image generation → Runway / Stable Diffusion
        │
        ├── API Call
        │       └── Call selected model via ModelRouter
        │
        ├── Response Validation (Zod)
        │       └── Validate response against pre-defined schema
        │
        ├── Guardrail Check
        │       └── Filter for NSFW, negativity, or irrelevant info
        │
        └── Return formatted response to UI
```

## 10. ModelRouter

The `ModelRouter` is the single entry point for all AI calls.

```typescript
// lib/ai/model-router.ts

export interface AIModelConfig {
  provider: 'anthropic' | 'openai' | 'google' | 'runway'
  model: string
  temperature: number
  maxTokens: number
}

export interface RouterOptions {
  task: 'reasoning' | 'chat' | 'summarization' | 'vision' | 'generation'
  complexity: 'low' | 'medium' | 'high'
  latencyPriority: 'speed' | 'quality'
  costPriority: 'cheap' | 'standard'
}

export async function routeToModel(
  prompt: string,
  options: RouterOptions
): Promise<AIResponse> {
  // 1. Select the best model for the task
  const selectedModel = selectModelBasedOnHeuristics(options)
  
  // 2. Call the model
  const response = await selectedModel.call(prompt)
  
  // 3. Validate the response (Zod)
  const validated = selectedModel.schema.parse(response)
  
  // 4. Log the call (for cost tracking and quality analysis)
  await logAICall({ prompt, model: selectedModel.name, cost: estimatedCost })
  
  return validated
}
```

---

# PART VIII: SPECIALIZED SYSTEMS

## 11. Try-On System Architecture

### The Try-On Pipeline
```
User uploads a photo (selfie / full-body)
    │
    ├── [Validation] Content moderation API (reject NSFW, non-human images)
    │
    ├── [Temporary Storage] Photo uploaded to Supabase Storage (private bucket)
    │
    ├── [Metadata Extraction] AI extracts features: skin tone, silhouette, dominant colors
    │
    ├── [Garment Selection] User selects a garment from the catalog
    │
    ├── [Prompt Construction] Build a rich prompt: user features + garment details + StyleDNA
    │       Example: "A person with warm undertone, athletic build, wearing a navy
    │       wool blazer. Photorealistic, high-resolution, soft studio lighting."
    │
    ├── [Image Generation] Call Runway / Stable Diffusion API
    │
    ├── [Post-Processing] Resize, compress, and add FITORA watermark
    │
    ├── [Storage] Permanent storage of generated image in Supabase Storage
    │
    ├── [Metadata] Save Try-On session to `try_on_sessions` table
    │
    └── [Delivery] Return image URL and metadata to the client
```

### Try-On State Machine
```typescript
type TryOnState = 
  | 'idle'
  | 'uploading-photo'
  | 'validating-photo'
  | 'selecting-garment'
  | 'generating-image'
  | 'post-processing'
  | 'success'
  | 'error'
  | 'cancelled'
```

## 12. Voice System Architecture

### Voice Flow
```
User speaks into mic
    │
    ├── [STT] Whisper API (OpenAI) converts speech to text
    │
    ├── [Text Processing] Text is sent to AI Chat API (same as text chat)
    │
    ├── [AI Response] AI generates a text response
    │
    └── [TTS] Text-to-Speech API (ElevenLabs) converts response to audio
```

## 13. Camera / AR System Architecture

### Camera Intelligence Flow
```
User points camera at a garment
    │
    ├── [Frame Capture] Real-time frame capture (WebRTC / iOS / Android camera API)
    │
    ├── [Object Detection] Gemini Vision / YOLO detects the garment and its placement
    │
    ├── [Garment Recognition] Identify garment type, color, pattern, brand (if visible)
    │
    ├── [Catalog Matching] Vector search through product catalog for similar items
    │
    └── [Overlay] Display matching products or styling suggestions over the camera feed
```

---

# PART IX: DATA LAYER

## 14. Database Architecture

### Schema Philosophy
- **Normalized core data, denormalized read data.**
- **Use foreign keys strictly.** `REFERENCES` constraints prevent orphaned data.
- **All text is stored in `citext` (case-insensitive text).**
- **All timestamps are in `timestamptz` (UTC).**
- **Soft deletes everywhere.** Never `DELETE`. Use `deleted_at`.
- **Indexes on every foreign key and every column used in a `WHERE`, `ORDER BY`, or `JOIN`.**

### Core Tables
| Table | Purpose |
|---|---|
| `profiles` | User profile data (extends `auth.users`) |
| `style_dnas` | User's StyleDNA (color, body, preferences) |
| `wardrobe_items` | Items owned by the user |
| `outfits` | AI-generated or user-created outfits |
| `products` | Marketplace products |
| `product_variants` | Size, color, and other variants of a product |
| `orders` | Purchase orders |
| `order_items` | Items within an order |
| `carts` | Active shopping carts |
| `cart_items` | Items within a cart |
| `try_on_sessions` | Records of AI Try-On sessions |
| `saved_items` | Items saved for later |
| `ai_conversations` | Chat conversation history |
| `ai_messages` | Individual messages in a conversation |

### Search
- **Full-text search:** Use PostgreSQL `tsvector` for searching products, outfits, and wardrobe items.
- **Vector search:** Use Supabase pgvector for visual similarity search (camera intelligence, "find similar items"). Images are embedded into a vector representation using a model like CLIP.

## 15. Caching Strategy

```
Cache Layer 1: In-Memory (React Query / Next.js Cache)
  - Duration: Session-level
  - Content: User profile, StyleDNA, wardrobe items

Cache Layer 2: Redis (Upstash)
  - Duration: Minutes to hours
  - Content: AI generated outfits (if the user asks for the same thing twice), product catalogs, featured items

Cache Layer 3: Edge / CDN (Vercel Edge Network)
  - Duration: Hours to days
  - Content: Static assets, product images, marketing pages

Cache Layer 4: Database Query Cache (Supabase)
  - Duration: Automatic by Supabase
  - Content: Indexed query results
```

### Cache Invalidation
- **User-specific data:** Invalidate on write (via Supabase Realtime subscription).
- **Product data:** Invalidate on product update, re-validate every 5 minutes (stale-while-revalidate).
- **AI generated results:** Not cached, or cached for a very short period (1 minute) to prevent hoarding.

## 16. Edge Functions

Use Edge Functions for:
- **Webhooks:** Stripe payment confirmation
- **Image processing:** Resize and optimize uploaded images before storing
- **Third-party integrations:** Sendgrid email, Twilio SMS
- **Lightweight data aggregation:** Simple analytics, daily summaries
- **Real-time broadcasting:** Pub/sub for live notifications

### Edge Functions Best Practices
- **Stateless:** An Edge Function should never have in-memory state.
- **Idempotent:** A webhook should be safe to receive multiple times.
- **Short-lived:** Execution time should be under 5 seconds (ideal).

## 17. Storage

### Supabase Storage Buckets
| Bucket | Purpose | Privacy |
|---|---|---|
| `avatars` | User profile pictures | Public (via URL) |
| `try-on-results` | Generated Try-On images | Private (signed URLs for 1 hour) |
| `product-images` | Product catalog images | Public |
| `wardrobe-uploads` | User-uploaded wardrobe photos | Private |
| `social-media` | Community post images | Public |

---

# PART X: PERFORMANCE & SCALABILITY

## 18. Performance Strategy

### Front-End
- **Static Generation (SSG) for marketing pages.** Build once, serve from CDN. Rebuild every hour.
- **Server-Side Rendering (SSR) for user dashboards.** Fresh data on every request.
- **Incremental Static Regeneration (ISR) for product pages.** Re-generate in the background when data changes.
- **Image optimization:** `next/image` with `priority` for above-the-fold images. Lazy loading for everything else. WebP format.
- **Code splitting:** Dynamic imports for heavy AI components (Try-On, Chat).
- **Font optimization:** `next/font` for Inter and Playfair Display. Subset.

### Back-End
- **Edge Functions for global users.** Minimize latency by running code close to the user.
- **Database connection pooling:** PgBouncer (managed by Supabase).
- **Read replicas:** For analytical queries and reporting (managed by Supabase).
- **Rate limiting:** Per-user and per-IP on all API routes. Prevents abuse and controls AI costs.
- **Query optimization:** `EXPLAIN ANALYZE` every slow query. `EXPLAIN` every new query before it hits production.

## 19. Scalability Planning (MVP → Global)

### Phase 1: MVP (0 - 1,000 users)
- **Stack:** Vercel (Pro), Supabase (Free Tier), Stripe (Test), Anthropic (API credits)
- **Cost:** ~$20 / month + API usage
- **Focus:** Product-market fit. Ship fast. Don't optimize prematurely.

### Phase 2: Traction (1,000 - 10,000 users)
- **Stack:** Vercel (Pro), Supabase (Pro), Stripe (Live), Redis (Upstash), Anthropic (Tiered pricing)
- **Cost:** ~$200 - $500 / month
- **Focus:** Conversion, retention, stability. Implement caching, monitoring, and error tracking.

### Phase 3: Growth (10,000 - 100,000 users)
- **Stack:** Vercel (Enterprise), Supabase (Team), Redis (Upstash), Cloudflare (CDN/CDN for images), Multi-region AWS Lambda for image processing
- **Cost:** ~$2,000 - $10,000 / month
- **Focus:** Personalization, performance, global expansion. Implement multi-region, CDN, and read replicas.

### Phase 4: Scale (100,000+ users)
- **Stack:** Vercel (Enterprise), Supabase (Enterprise), Multi-region CDN, Dedicated image processing pipeline, Full observability (Datadog / Grafana / Sentry), Dedicated AI infrastructure (GPU clusters for image generation)
- **Cost:** $20,000+ / month
- **Focus:** Machine learning, AI research, marketplace scaling, global compliance (GDPR, CCPA).

---

# PART XI: FUTURE PROOFING

## 20. Rule of Extensibility

Every architectural decision must answer:
- "Can this support 10x more users with only a config change?"
- "Can this support 10x more features with only additions, not rewrites?"
- "Can we swap the underlying provider with only an interface change?"

## 21. The "S-Shape" of Architecture

Good architecture is not a flat line. It is an 'S' shape.

```
Complexity
   │
   │    ┌───────────────── Global Scale
   │    │
   │   ╱
   │  ╱  Steady State (Vertical Scaling)
   │ ╱
   │╱
   ├───────────────────────── Time
   │
   │\    Rapid Growth (Horizontal Scaling, Introducing New Services)
   │ \
   │  \
   │   \
   │    └───────────────── MVP (Monolith)
```

- **Day 1:** Monolith. Fast, simple, cheap.
- **Month 6:** Introduce micro-frontends. Split the marketing site from the app.
- **Year 1:** Introduce service boundaries. Extract the AI engine, the commerce engine, and the social engine.
- **Year 2+:** Fully distributed. Microservices for key domains. Cloud-native everything.

## 22. The Quarterly Architecture Review (QAR)

Every quarter, the architecture is audited against:
- New features added. Do they fit the existing structure?
- Performance metrics. Are we hitting our targets?
- Technical debt. Is there any?
- Security. Are there new vulnerabilities?
- Scalability. Are we ready for the next 10x?

The output is a single document: `ARCHITECTURE-REVIEW-Q[Number]-[Year].md` in the `ops/architecture/` directory.

---

# PART XII: THE NON-NEGOTIABLES

## The 10 Architecture Commandments

1. **Every API returns a typed, consistent response.** Use a global `ApiResponse<T>` for all API call types.
2. **Every database table has an RLS policy, an index, and a soft delete.** No exceptions.
3. **Every AI call is logged.** Track the model, the cost, the latency, and the result for every single call.
4. **Every component is typed.** No `any`. No `// @ts-ignore`. No `prop-types`.
5. **Every error is handled.** `try/catch` around every `await`. Every error is logged. Every error sent to the user via a Toast, not a browser console.
6. **Every feature has a test.** Unit, integration, or E2E. If you can't test it, it shouldn't be in the code.
7. **Environment variables are never committed.** Use `.env.example` with placeholder values. Use `.env.local` for development.
8. **Never leak API keys to the client.** All AI calls go through server actions or edge functions.
9. **Never block the main thread.** All heavy computation (image resizing, AI generation) is offloaded to worker threads, background functions, or edge functions.
10. **Trust, but verify.** Every piece of data from an external source (user, AI, third-party API) is validated with Zod before being trusted.

---

# APPENDIX: DIAGRAMS

## A. Data Flow: AI Stylist Request

```
User types: "What should I wear for a date tonight?"
    │
    └── Client Component (Chat Input)
        │
        ├── Optimistic UI Update (show user message immediately)
        │
        └── Server Action: `generateOutfitSuggestion(userId, query, context)`
            │
            ├── Fetch Context (StyleDNA, Wardrobe, History)
            │
            ├── Select Model (Router chooses Claude)
            │
            ├── Call Model (with prompt + context)
            │
            ├── Validate Response (Zod)
            │
            ├── Guardrail Check (safety, relevance)
            │
            ├── Save to Database (`ai_messages`, `ai_conversations`)
            │
            └── Return formatted response to Client
                │
                └── Client Component (stream text, show outfit card, CTA)
```

## B. Data Flow: Try-On Session

```
User uploads photo + selects garment
    │
    └── Client Component (Try-On Form)
        │
        ├── Upload Photo to Supabase Storage (private)
        │
        ├── Validate Photo (content moderation)
        │
        └── Server Action: `generateTryOnImage(sessionId, photoUrl, garmentId)`
            │
            ├── Fetch Garment Details (color, material, style)
            │
            ├── Fetch User StyleDNA
            │
            ├── Build Rich Prompt (image generation)
            │
            ├── Call Image Generation Model (Runway)
            │
            ├── Post-Processing (resize, optimize, watermark)
            │
            ├── Save to Storage (public bucket)
            │
            ├── Save to Database (`try_on_sessions`)
            │
            └── Return image URL to Client
                │
                └── Client Component (display result with share/save/buy CTAs)
```

## C. System Dependency Graph

```
                    ┌─────────────────┐
                    │   Next.js App   │
                    │   (Frontend)    │
                    └────────┬────────┘
                             │
              ┌──────────────┼──────────────┐
              │              │              │
   ┌──────────┴──┐  ┌───────┴──────┐  ┌────┴──────┐
   │ Supabase    │  │   AI Layer   │  │  Redis    │
   │ (Auth/DB)   │  │ (Claude/GPT) │  │ (Cache)   │
   └─────────────┘  └──────────────┘  └───────────┘
        │                  │
   ┌────┴─────┐        ┌────┴─────┐
   │ Stripe   │        │  AI      │
   │ Payments │        │  Embed   │
   └──────────┘        └──────────┘
```
