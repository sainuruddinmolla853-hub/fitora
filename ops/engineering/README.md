# Engineering

> Technical implementation details for FITORA's systems.

---

## Files in This Section

| File | Purpose |
|------|---------|
| [`API-DESIGN.md`](API-DESIGN.md) | API design principles, endpoints, versioning |
| [`API-SECURITY.md`](API-SECURITY.md) | API security, auth, rate limiting |
| [`DATABASE-SCHEMA.md`](DATABASE-SCHEMA.md) | PostgreSQL schema documentation |
| [`DATABASE-PERFORMANCE.md`](DATABASE-PERFORMANCE.md) | Indexing, query optimization |
| [`EDGE-FUNCTIONS.md`](EDGE-FUNCTIONS.md) | Edge function architecture |
| [`CACHING-STRATEGY.md`](CACHING-STRATEGY.md) | Caching layers and strategies |
| [`REALTIME.md`](REALTIME.md) | Real-time features, WebSockets |
| [`FILE-STORAGE.md`](FILE-STORAGE.md) | Image and file storage |

## Technology Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS
- **Components:** shadcn/ui
- **Backend:** Supabase (PostgreSQL, Auth, Realtime, Storage)
- **State:** Zustand (client-side)
- **ORM:** Native Supabase types + Drizzle (read-heavy)
- **AI:** Anthropic Claude, Gemini, Runway
- **Payment:** Stripe
- **Hosting:** Vercel
- **Analytics:** Segment + Amplitude (or Mixpanel)
- **Monitoring:** Sentry, LogRocket
- **Communication:** SendGrid (email), Twilio (SMS)

## Development Workflow

```
Feature branch → Pull request → Code review (peer + AI) → Merge to main → Deploy to staging → E2E tests → Deploy to production
```

### CI/CD

- **GitHub Actions:** Lint → Type check → Test → Build → Deploy
- **Staging:** `feat/` branches auto-deploy to staging
- **Production:** Manual `main` branch merge deploys to production

### Database Migrations

- **Migration tool:** Supabase CLI
- **Naming:** YYYYMMDDHHMMSS_descriptive_name.sql
- **Test data:** Seeded via TypeScript scripts in `supabase/seeds/`
- **Rollback:** Every migration includes a `DOWN` script for rollback

### Code Quality

- **Linting:** ESLint (Next.js + TypeScript + Prettier)
- **Formatting:** Prettier (2 spaces, trailing commas, single quotes)
- **Testing:** Jest (unit), Playwright (E2E)
- **Coverage:** 80% minimum for new code

## Environment Setup

```bash
# 1. Clone repository
git clone https://github.com/fitora/fitora.com.git
cd fitora.com

# 2. Install dependencies
npm install

# 3. Set up environment
cp .env.example .env.local
# Fill in Supabase, Stripe, Anthropic keys

# 4. Start dev server
npm run dev

# 5. (Optional) Start Supabase locally
npx supabase start
```

## Environment Variables

```env
# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Server only
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
ANTHROPIC_API_KEY=your-anthropic-key
STRIPE_SECRET_KEY=your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=your-webhook-secret-key
UPSTASH_REDIS_REST_URL=your-redis-url
UPSTASH_REDIS_REST_TOKEN=your-redis-token
SENTRY_DSN=your-sentry-dsn

# AI Models
# (Loaded at runtime, not exposed to client)
```