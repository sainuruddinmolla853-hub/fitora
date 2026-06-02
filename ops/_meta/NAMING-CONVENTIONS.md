# Naming Conventions

> The source of truth for how we name everything in FITORA.

Consistent naming reduces cognitive load, enables searchability, and prevents the chaos of a grown codebase.

---

## File & Folder Names

### General Rules

```
# Folders: kebab-case
checkout-flow/
user-segments/
seller-dashboard/

# Files: KEBAB-UPPERCASE for docs
README.md
DOMAIN-MODEL.md
PROMPT-TEMPLATES.md

# Files: Kebab-Case for code
PaymentGateway.ts
checkout-form.tsx
seller-dashboard.ts

# Files: camelCase for utilities
formatPrice.ts
useAuth.ts
getUserProfile.ts
```

- **All caps for system files** (README, DOMAIN-MODEL, etc.) — makes them stand out.
- **Prefix for grouping: `feature-type-name`**
  - `product-card-list.tsx`
  - `api-payment-intent.ts`
  - `use-checkout-form.ts`
- **No plural file names.** `product.ts`, not `products.ts`.

### Source Code Hierarchy

```
/components/
  /ui          → low-level, shadcn/ui building blocks (Button, Input)
  /molecules   → composed of 2+ UI primitives (ProductCard, SearchBar)
  /organisms   → complex, domain-specific (TryOnCanvas, WardrobeGrid)
  /layout      → structural (Navigation, Sidebar, Footer)
  /marketing   → landing, brand pages (HeroSection, FeatureGrid)

/lib/
  /ai          → AI model wrappers, prompt builders, guardrails
  /api         → API clients, fetchers, error handling
  /hooks       → React hooks
  /store       → state management (Zustand)
  /types       → TypeScript types, interfaces, schemas
  /utils       → pure functions, helpers

/app/
  /(marketing)   → public marketing pages
  /(app)         → authenticated app shell
  /(auth)        → auth flows (login, signup, password reset)
  /(partner)     → seller / partner portal
  /api           → Next.js API routes (rare, prefer edge functions)
```

## Naming Specifics by Type

### Components

```tsx
// Page / Route: PascalCase + Page suffix
/app/(app)/dashboard/page.tsx       → DashboardPage
/app/(app)/wardrobe/page.tsx        → WardrobePage

// Feature Components
<ProductCard />                  → PascalCase
<try-on-section />               → kebab-case for CSS class names

// Shared Components in /components/ui
<Button>, <Input>, <Dialog>      → Simple, domain-agnostic

// Feature-Specific Components
<ProductCard>, <TryOnButton>    → Domain-contextual names
```

### Functions

```ts
// React Hooks
useAuth(), useCart(), useTryOn()  → use prefix + PascalCase

// Pure Utilities
formatPrice(), calculateDiscount()  → camelCase, verb first
const formatDate = ...

// API Wrappers
api.products.getById()           → dot notation for API clients
api.tryOn.generatePreview()

// Edge Functions
import { handler } from './api/v1/generate-style'
// File name is the API endpoint path
```

### Types

```ts
// Interfaces (objects & shapes)
interface UserProfile { ... }
interface TryOnResult { ... }

// Type Aliases (unions, complex types)
type ProductCategory = 'shoes' | 'tops' | 'bottoms' | 'accessories'
type StyleDNA = BoundingBox & StyleAttributes

// Enums / Constants
enum OrderStatus { PENDING = 'pending', ... }
// Prefer union types over enums:
type OrderStatus = 'pending' | 'shipped' | 'delivered' | 'cancelled'

// Zod Schemas
const userProfileSchema = z.object({ ... })  // Schema suffix
const checkoutFormSchema = z.object({ ... })
```

### Database

```sql
-- Tables: snake_case, plural
profiles
wardrobe_items
outfits
style_dna
saved_items
try_on_sessions

-- Columns: snake_case
created_at
updated_at
deleted_at (soft delete)
user_id
product_sku

-- Foreign Keys: table_column_id
user_id references profiles(id)
product_id references products(id)
cart_id references carts(id)

-- Indexes: tablename_column
idx_wardrobe_items_user_id
idx_outfits_created_at
```

### Routes / URLs

```
/app/tryon/page.tsx              → /tryon
/app/(app)/wardrobe/page.tsx     → /wardrobe (grouping, no URL segment)
/app/(partner)/dashboard/page.tsx → /dashboard (resolved from structure)

/app/api/v1/generate-style.ts    → /api/v1/generate-style (edge)
/app/api/v1/payment-intent.ts    → /api/v1/payment-intent
```

### Environment Variables

```env
# Public (prefixed with NEXT_PUBLIC_)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_APP_URL=

# Private (server-only)
SUPABASE_SERVICE_ROLE_KEY=
ANTHROPIC_API_KEY=
RUNWAY_API_KEY=
GITHUB_CLIENT_ID=
```

## AI Context        Passing & Retrieval

```
# For AI context naming (tags, keywords in prompts)
fitora:product:smart-match       → semantic tag for search
fitora:ux:try-on-flow            → context category label
fitora:style:oversized-casual    → domain specific tag
```

## What to Avoid

| Anti-Pattern | Why It's Bad | Correct |
|-------------|-----------|---------|
| `utils.ts` | Too vague | `date-utils.ts`, `money-utils.ts` |
| `components` mega-folder | Unmaintainable | Sub-divide by function/area |
| `types.ts` | Won't scale | Co-locate with feature or split into `types/` |
| Magic numbers | Opaque | Named constants |
| `const x` for interfaces | Generic | descriptive, semantic names |
ée.g. `interface Props` | 
| `const x` inside render | Memory thrash | Memoize or move outside |
