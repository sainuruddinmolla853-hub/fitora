# Information Architecture

> How content is organized, structured, and navigated in FITORA.

---

## Site Map

```
/
├── (marketing)
│   ├── /                       (Landing page)
│   ├── /features              (Product features)
│   ├── /pricing               (Plans & pricing)
│   └── /about                 (About FITORA)
│
├── (app) [auth required]
│   ├── /dashboard             (Home feed, personalized)
│   ├── /discover            (Explore, trending, search)
│   ├── /shop                  (Product catalog, browsing)
│   ├── /shop/[...slug]      (Product detail)
│   ├── /wardrobe             (My wardrobe - uploads, organize)
│   ├── /outfits                (My saved outfits)
│   ├── /saved                 (Saved products & items)
│   ├── /tryon                 (Virtual try-on interface)
│   ├── /glow-up               (Glow-up analysis & tips)
│   ├── /style-dna             (My StyleDNA profile)
│   ├── /chat                  (Fashion chat with AI)
│   ├── /voice                 (Voice mode interface)
│   ├── /camera                (Camera intelligence)
│   ├── /profile               (My profile settings)
│   ├── /community             (Social feed, explore)
│   ├── /community/post/[id] (Individual post)
│   ├── /orders               (Order history)
│   └── /settings              (Account settings)
│
├── (auth)
│   ├── /login                (OAuth + Magic Link)
│   ├── /signup              (Registration)
│   ├── /forgot-password    (Password reset)
│   └── /onboarding          (StyleDNA quiz, walkthrough)
│
├── (partner) [seller portal]
│   ├── /dashboard             (Seller home)
│   ├── /products             (Manage products)
│   ├── /orders                (Manage orders)
│   ├── /analytics            (Store performance)
│   ├── /settings               (Store settings)
│   └── /community          (Seller community, forums)
│
└── (admin) [admin only]
    ├── /users              (User management)
    ├── /sellers             (Seller management)
    ├── /products          (Product catalog)
    ├── /orders               (All orders)
    ├── /analytics          (Full analytics)
    └── /settings          (Platform settings)
```

## Navigation Patterns

### Primary Navigation (Desktop)

```
Left Sidebar (persistent on desktop)
├── FITORA logo
├── Home (dashboard)
├── Discover
├── Wardrobe
├── Shopping Cart (with count badge)
├── AI Chat
├── Community
└── My Profile
```

### Bottom Navigation (Mobile)

```
Home    Discover    Wardrobe    Cart    Profile
```

### Floating Action Button (FAB)

```
+ (Add item / Try on / Ask AI)
```

## Content Hierarchy

Every page follows this hierarchy:

```
1. [Header]
   → Page title + back arrow (if needed)
2. [Primary Content]
   → Feed, list, detail, or chat
3. [Secondary Content]
   → Related products, outfits, actions
4. [Sticky CTA or Footer]
   → Primary action button (e.g., "Add to cart")
```