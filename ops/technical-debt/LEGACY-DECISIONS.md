# Legacy Decisions

> Decisions that were made for practical reasons but will need revisiting.

---

## Decision Log

### 1. Supabase Auth over NextAuth
**Date:** 2026-04-01
**Status:** Accepted, but may revisit
**Reason:** Easier integration, but less community support than NextAuth. Consider NextAuth in the future if we need more providers or custom flows.

### 2. Vercel Edge Functions over Lambda
**Date:** 2026-04-01
**Status:** Accepted
**Reason:** Vercel edge functions are free, fast, and simple. But they have execution time limits. In the future, if we need longer-running AI processes, consider dedicated cloud functions (e.g., Cloudflare Workers, AWS Lambda).