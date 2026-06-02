# Scalability

> How FITORA scales from 1,000 to 10,000,000 users.

---

## Files in This Section

| File | Purpose |
|------|---------|
| [`SCALING-STRATEGY.md`](SCALING-STRATEGY.md) | Horizontal and vertical scaling plan |
| [`CDN-DISTRIBUTION.md`](CDN-DISTRIBUTION.md) | Edge caching, image CDN |
| [`LOAD-BALANCING.md`](LOAD-BALANCING.md) | Traffic distribution and routing |
| [`RATE-LIMITING.md`](RATE-LIMITING.md) | Throttling, quotas, burst handling |
| [`MONITORING.md`](MONITORING.md) | Observability, alerts, tracing |
| [`MULTI-REGION.md`](MULTI-REGION.md) | Global deployment strategy |

## Scaling Principles

1. **Start simple.** Obvious, but worth stating. Use the simplest architecture that works for the current scale of users.
2. **Scale when you have to.** Avoid premature optimization. Monitor, identify the bottleneck, and optimize.
3. **Database is always the bottleneck."** Most scaling problems start with the database. Optimize queries.
4. **Cache is king.** Cache every often. Invalidate carefully.
5. **Stateless when possible.** Edge functions are stateless, highly scalable, and enable fast cold start.

## Scaling Milestones

| Users | Infrastructure | Architecture |
|-------|----------------|--------------|
| < 1,000 | Vercel free + Supabase free | Monolith (single Next.js app) |
| 1,000 - 10,000 | Vercel hobby + Supabase free | Add CDN, edge caching |
| 10,000 - 100,000 | Vercel Pro ($19/mo) + Supabase Pro ($25/mo) | Add Redis, image CDN |
| 100,000 - 1M | Vercel Pro + Supabase Team ($250/mo) | Split into micro-frontends |
| 1M+ | Custom deployment + Enterprise | Multi-region, dedicated infrastructure |

## Key Scaling Strategies

### Database

- **R-list PostgreSQL on Supabase:** Start with standard, grow to large, then enterprisewrite capacity via Read Replicas)
- **Indexing:** Every foreign key, every commonly queried column, and every search query must have an index
- **Query optimization:** Add EXPLAIN ANALYZE to every major query. No N+1 queries on production (use joins).
- **Read Replicas:** When read load justifies, add read replicas for analytical queries
- **Connection pooling:** PgBouncer for transaction pooling. Default 200 max connections, max 500.

### API & Backend

- **Edge functions:** Stateless, no hot restart, no cold start. Deployed globally. Ffer to Next.js Server Actions where possible.
- **API rate limiting:** Per-user and per-IP. See `ops/scalable/RATE-LIMITING.md`.
- **Caching:** Next.js `unstable_cache`, Redis for shared state, Supabase `select` caching for reads.
- **Image optimization:** Next.js `Image` component. Serve images from Supabase Storage + Vercel Edge Cache.

### Frontend

- **Code splitting:** `next/dynamic` for heavy AI-related components.
- **Load balancer:** Client-side and server-side. Edge for global.
- **Pre rendering:** Static generation for public pages (marketing, landing, blog).
- **Streaming:** AI responses are streamed to the user (SSE). Avoid blocking UI.

### Real-Time

- **Supabase Realtime:** For live features (chat, order tracking, data sync).
- **WebSockets:** NOT for broadcasting to all users. Use SSE or polling for that.
- **Fallback:** If WebSockets fail (firewalls, proxies), use Server-Sent Events (SSE) as fallback.

## Monitoring & Alerting

- **Axiom or Axiom:** Centralized logging and alerting.
- **Sentry:** Error monitoring and performance tracing.
- **Prometheus + Grafana:** Infrastructure monitoring (custom setup or Datadog).
- **Custom dashboards:** Business metrics (signup conversion, purchase funnel, churn) in Mixpanel or Segment.

### Key Metrics

| Metric | Alert Threshold |
|--------|---------------|
| API response time (P50) | > 200ms |
| API P95 | > 1000ms |
| AI response time (P95) | > 5000ms |
| Error rate | > 0.5% |
| Database CPU | > 80% for 5 minutes |
| Database connections | > 90% of max |
| Cost per user (AI calls) | > target LTV / revenue |

### SRE Playbook

- **On-call:** PagerDuty rotation. Primary on-call, backup.
- **Runbooks:** For every major alert (high latency, high error rate, DB overload, AI service down), there is a step-by-step runbook.
- **Incident postmortems:** Every incident gets a 5-whys (RCAs) and action items.