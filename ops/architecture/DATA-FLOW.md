# Data Flow

> How data moves through FITORA, from user action to system response.

---

## Core Data Flows

### 1. User Authentication

```
User opens app
    │
    ▼
Next.js Server Component (no JS shipped)
    │
    ├── middleware.ts checks for auth session (Supabase cookie)
    │
    ├─ No session → Redirect to /(auth)/login
    │
    │   ┌──────────────┐
    │   │ OAuth (Google│
    │   │ Apple etc.)   │
    │   │ Magic Link    │
    │   │ Password      │
    └──────►│ PKCE flow   │
           └──────────────┘
           │
           ▼
FITORA creates profile row in profiles table
           │
           ▼
Redirect to original route / (app)/dashboard
```

### 2. Generating a Try-On

```
User clicks "Try On" on a product card
    │
    ▼
Client Component (useState for loading)
    │
    ├── Prepares form data: product_id, user_photo_url, style_dna_snapshot
    ▼
Server Action: generateTryOn(formData)
    │
    ├── Validates user has active session (Supabase RLS)
    ├── Fetches user's StyleDNA from profiles/style_dna
    ├── Builds prompt:
    │   ├── Base prompt: "Generate a realistic try-on image..."
    │   ├── Style context: user.style_dna.preferences
    │   ├── User's photo: original_photo (optional)
    │   └── Product details: product.name, images, category
    ▼
AI Service (Anthropic/Runway)
    │
    ├── Sends prompt + image base64
    ├── Receives generated image URL
    ├── Validates guardrails (no NSFW, appropriate content)
    └── Parses result
    │
    ▼
Server Action
    │
    ├── Inserts into try_on_sessions table:
    │   ├── user_id, product_ids, photo_url, generated_photo_url
    │   └── result_metadata (confidence, mapping data)
    ├── Updates user activity stats
    └── Returns success with image URL
    │
    ▼
Client Component displays preview + "Save Outfit" + "Buy Now"
    │
    └── Logs event: try_on.generation.completed (Analytics)
```

### 3. Checkout Flow

```
User clicks "Buy Now"
    │
    ▼
Client Component
    ├── Checks: is the user signed in?
    │   ├── No → redirect to auth, store cart state
    │   ├── Partial → prompt for missing info
    │   └── Yes → proceed to checkout
    ▼
Server Action: createPaymentIntent(cart_items, user_id)
    │
    ├── Verifies product availability (inventory check)
    ├── Calculates total: sum(items.price × qty) + shipping + tax
    ├── Creates order record in orders table (status: pending)
    └── Creates Stripe payment intent with order_id in metadata
    ▼
Client Component (Stripe Elements)
    ├── User enters card
    ├── Payment is processed by Stripe (PCI compliant)
    ├── Webhook received by /api/v1/stripe/webhook
    │   ├── Payment succeeded → update order status, send confirmation
    │   ├── Payment failed → notify user, retry flow
    │   └── Payment requires action → 3D Secure, etc.
    └── Order status updated in real-time (Supabase Realtime)
```

### 4. Style Discovery / AI Chat

```
User sends message: "I have a date tonight, what should I wear?"
    │
    ▼
Client Component: ChatInterface (messages state)
    ├── Appends user message to local state
    ├── Streams message to server
    ▼
Server Action: chatAgent(message_history, user_id)
    │
    ├── User's StyleDNA fetched from DB:
    │   ├── Warm undertone → suggest warm tones
    │   ├── Budget: mid → filter by price range
    │   ├── Preferred style: smart-casual, elegant
    │   └── Body type (opt-in) → flattering silhouettes
    ├── Builds context:
    │   ├── User's wardrobe items (top picks based on occasion)
    │   ├── Top product picks from marketplace
    │   └── Outfit combinations from the user's past outfits
    ├── Generates response:
    │   ├── Natural language suggestion
    │   ├── Outfit composition: item1 + item2 + item3
    │   └── CTA: "Let me put this together for you." [Try On] [Buy]
    └── Returns structured response
    ▼
Client Component renders
    ├── AI response text (streaming)
    ├── Product cards embedded in chat (clickable)
    └── Quick actions: [Try It On] [Add to Cart] [Save Outfit]
    │
    └── Logs: chat.message.sent, chat.response.generated (Analytics)
```

## Data Flow Principles

1. **Never Trust the Client.** All form data re-validated on server.
2. **RLS is the Default.** Database row-level security filters data by user.
3. **Edge Functions are Stateless.** No user sessions, no local state, no hot reloading needed.
4. **AI Calls are Asynchronous.** User sees a loading state, then a generated product. Streaming is preferred.
5. **Analytics Fire-and-Forget.** Analytics logging is a side effect, not a blocking operation.
6. **Cache Invalidation is Explicit.** Next.js `revalidate` or `unstable_noStore` used deliberately.