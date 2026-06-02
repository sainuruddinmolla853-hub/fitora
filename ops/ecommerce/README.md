# Ecommerce

> How FITORA handles products, checkout, payments, and orders.

---

## Files in This Section

| File | Purpose |
|------|---------|
| [`CATALOG.md`](CATALOG.md) | Product listing, search, filtering |
| [`CHECKOUT.md`](CHECKOUT.md) | Checkout flow, cart, addresses |
| [`PAYMENT.md`](PAYMENT.md) | Payment processing, Stripe integration |
| [`INVENTORY.md`](INVENTORY.md) | Stock management, availability |
| [`ORDERS.md`](ORDERS.md) | Order lifecycle, tracking, fulfillment |
| [`DISCOUNTS.md`](DISCOUNTS.md) | Promotions, coupons, loyalty rewards |
| [`INVOICE.md`](INVOICE.md) | Invoicing, receipts, accounting |

## Ecommerce Architecture

```
User browses catalog
  → AI recommendations
    → User adds to cart
      → Checkout (Stripe)
        → Order created (supabase)
          → Inventory updated
            → Order shipped
              → Tracking updated
                → Order completed
                  → Analytics tracked
                    → User feedback
```