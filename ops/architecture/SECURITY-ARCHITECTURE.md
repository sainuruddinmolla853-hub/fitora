# Security Architecture

> How FITORA protects data, users, and AI integrity.

---

## Defense in Depth

```
User Browser → HTTPS → Cloudflare → Vercel Edge → Next.js App → Supabase → PostgreSQL
                    ↓                                        ↓
               Rate Limiting                         Auth / RLS / Encryption
```

## Authentication

### Supabase Auth

- **OAuth providers:** Google, Apple (and future: Twitter, TikTok)
- **Email/password:** Opt-in, not recommended. Prefer OAuth + Magic Links.
- **Magic links:** Default. Sent to email. Click to log in.
- **JWT tokens:** Managed by Supabase. Short-lived access tokens + refresh tokens.
- **PKCE:** Optional. Enables OAuth flows without a backend server for token exchange.
- **Sessions:** Stored in `httpOnly` cookies. Client has zero access to tokens.
- **RLS:** Every database table has Row Level Security policies. No user reads another user's data. Ever.

### Session Flow

```
User Login
    │
    ├── Supabase returns access_token + refresh_token + expires_in
    └── Server sets `httpOnly` cookie: supabase-auth-token
         │
         ├── access_token (short-lived, ~1 hour)
         ├── refresh_token (long-lived, ~7 days)
         └── Supabase refreshes automatically on API calls

Every Request
    │
    ├── middleware.ts reads cookie
    ├── Verifies JWT signature with Supabase public key
    └── Extracts user (nextAuthUser for Next.js request context)
```

## Authorization (RLS)

Row Level Security in PostgreSQL. Every table enforces access control at the database layer.

### Example Policy

```sql
-- Allow users to read only their own profile
CREATE POLICY "Users can read their own profile"
ON profiles
FOR SELECT
USING (auth.uid() = id);

-- Allow users to update only their own profile
CREATE POLICY "Users can update their own profile"
ON profiles
FOR UPDATE
USING (auth.uid() = id);
```

### Tables and Policies

| Table | Read | Write |
|-------|------|-------|
| profiles | own | own |
| style_dna | own | own (via AI) |
| wardrobe_items | own | own |
| outfits | own | own (public: read) |
| products | public | seller only |
| saved_items | own | own |
| try_on_sessions | own | own |
| orders | own | own (admin/global read) |
| business_accounts | public read | own + admin |
| social_posts | public (own edit) | public write |

## Data Encryption

- **In transit:** TLS 1.3 on all connections. No HTTP.
- **At rest:** Managed encryption by Vercel, Supabase, and Stripe. AES-256.
- **Sensitive data:** Credit card numbers are handled by Stripe (PCI compliant). We store **zero** card data.

## AI Security

- **Prompt injection prevention:** All user input is sanitized before reaching LLM prompts.
- **Guardrails:** Content moderation API (or in-Prompt) on all AI outputs.
- **Rate limiting:** AI calls per user (Tier 1: 5/day free, paid: unlimited).
- **Cost control:** AI token budgets, max token limits per request.
- **Audit trail:** Every AI prompt and response is logged for review (anonymized after 30 days).
- **No raw AI responses to client:** AI generates output, server parses/validates, client receives clean data.

## API Security

- **Edge Functions:** Not publicly exposed. Called only by Server Actions.
- **Server Actions:** Authenticated by Supabase session. No API keys exposed to client.
- **Rate limiting:** Per-IP and per-user.
- **CORS:** Strict. No wildcards.
- **Input validation:** Zod schemas on every API input.

## File Uploads

- **Storage bucket:** `avatars` for user profile images, `products` for seller uploads.
- **Max size:** 5MB for avatars, 10MB for products.
- **Validation:** File type (only images: jpg, png, webp), file size.
- **Processing:** AI-generated images are stored in Supabase Storage. URLs are public but not guessable.