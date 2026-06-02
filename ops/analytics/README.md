# Analytics

> How FITORA measures and learns from user behavior.

---

## Files in This Section

| File | Purpose |
|------|---------|
| [`EVENT-SCHEMA.md`](EVENT-SCHEMA.md) | Event taxonomy and schema |
| [`METRICS.md`](METRICS.md) | Key metrics and targets |
| [`TRACKING.md`](TRACKING.md) | Tracking implementation |
| [`FUNNEL-ANALYSIS.md`](FUNNEL-ANALYSIS.md) | User journey funnels |
| [`AI-INSIGHTS.md`](AI-INSIGHTS.md) | Metrics specific to AI features |

## Event Taxonomy

All events follow the `category.action.attribute` naming convention.

```
Examples:
- user.signup.completed
- user.login.started
- ai.stylist.requested
- ai.stylist.response.received
- ai.try_on.generated
- ai.try_on.saved
- product.viewed
- product.added_to_cart
- checkout.started
- checkout.completed
- order.paid
- social.post.created
- social.post.liked
```

## Key Metrics Dashboard

| Metric | Target | Data Source |
|--------|--------|-------------|
| Monthly Active Users (MAU) | 10K (Y1) | Auth system |
| Daily Active Users (DAU) | 2K (Y1) | Auth system |
| Revenue | $1M (Y1) | Stripe |
| Average Order Value (AOV) | $75 | Checkout |
| Conversion Rate | 5% | Product page |
| Signup Rate | 40% | Landing page |
| AI Usage Rate | 60% of DAU | AI events |
| Premium Conversion | 10% | Subscription |
| Churn Rate | <5%/mo | Auth system |
| NPS | > 50 | Survey |
| CSAT | > 4.0 | Support tickets |

## Privacy-First Analytics

- **Opt-in only:** No tracking without explicit consent.
- **Anonymization:** PII is stripped before analytics processing.
- **Data retention:** Analytics data retained for 2 years.
- **GDPR compliance:** Users can request full data deletion (including analytics).