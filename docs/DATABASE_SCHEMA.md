# Database Schema Analysis & Recommendations

**Date:** Sunday, May 31, 2026

## Current State
You have 18 SQL migration files in `supabase/migrations/`. 

1. `00001_create_profiles.sql`
2. `00002_create_style_dna.sql`
3. `00003_create_wardrobe_items.sql`
4. `00004_create_outfits.sql`
5. `00005_create_business_accounts.sql`
6. `00006_create_products.sql`
7. `00007_create_try_on_sessions.sql`
8. `00008_create_saved_items.sql`
9. `00009_create_notifications.sql`
10. `00010_create_outfit_items.sql`
11. `00011_create_social_tables.sql` (VIOLATES MVP KILL LIST)
12. `00012_create_style_dna_revisions.sql`
13. `00013_create_ai_feedback.sql`
14. `00014_create_camera_analyses.sql` (VIOLATES MVP KILL LIST)
15. `00015_create_brands.sql`
16. `00016_create_seller_inventory.sql` (VIOLATES MVP KILL LIST)
17. `00017_create_product_variants.sql`
18. `00018_create_embeddings.sql`

## Recommendations

### 1. Delete Non-MVP Migrations
**Why:** Your `MVP-KILL-LIST.md` correctly states that Social, ML Recommendations, and Creator components must wait. Having these tables in the MVP database schema violates the single responsibility of the MVP phase, slowing down queries, complicating RLS policies, and increasing cognitive overhead.
**Tradeoff:** If you delete them, you will have to write them later. This is a good thing. Do not predict the future database schema until you have real user data.
**Cost:** Reduces Supabase compute/RAM requirements during MVP.
**Risk:** Zero.

### 2. Implement Row-Level Security (RLS) Strictly
**Why:** The `FITORA_ARCHITECTURE_BIBLE.md` mandates RLS. If these `.sql` files do not have `ALTER TABLE x ENABLE ROW LEVEL SECURITY;` and corresponding `CREATE POLICY` statements, you are shipping a massive security hole.
**Tradeoff:** Writing RLS policies in SQL is tedious and error-prone.
**Risk:** If RLS is misconfigured, User A can read User B's wardrobe items and StyleDNA.

### 3. Use `pgvector` for StyleDNA Immediately
**Why:** Migration `00018_create_embeddings.sql` should actually be moved to `00002_create_style_dna.sql`. Your entire value prop relies on semantic similarity. The StyleDNA must be stored as a vector natively from Day 1 to allow the AI to quickly query "users with similar aesthetic preferences."

## Proposed MVP Schema
*   `profiles` (1:1 with `auth.users`)
*   `style_dnas` (1:1 with `profiles`, contains vector embedding)
*   `wardrobe_items` (1:N with `profiles`)
*   `try_on_sessions` (Tracking generation costs and results)
*   `products` (B2B/Marketplace catalog)

**Action Item:** Condense the 18 migrations into 5 core migrations.
