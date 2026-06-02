# Components Library

> Reusable, composable, and accessible UI components for FITORA.

---

## Base: shadcn/ui

FITORA uses **shadcn/ui** as the primary component library. Every shadcn component is a copy-pasteable code block, meaning we own the source code and can customize freely.

### Base shadcn Components

```
/components/ui/
├── Button
├── Input
├── Textarea
├── Select
├── Dialog
├── DropdownMenu
├── Tabs
├── Card
├── Table
├── Toast
├── Skeleton
├── Badge
├── Avatar
├── Tooltip
├── Popover
├── Calendar
├── ScrollArea
├── Separator
└── ... (full shadcn list)
```

### Custom Components

Built on top of shadcn/ui primitives for FITORA-specific needs.

### Layout

```tsx
// AppShell - Main app layout with sidebar, nav, content
<AppShell
  sidebar={<Sidebar />}
  header={<Header />}
  main={<main>{children}</main>}
  footer={<Footer />}
/>

// Sidebar - Navigation sidebar with sections
<Sidebar
  sections={[
    { label: 'Discover', items: [...] },
    { label: 'My Style', items: [...] },
  ]}
/>

// Header - Top bar with search, profile, notifications
<Header
  searchEnabled
  notificationsEnabled
  onSearchChange={handleSearch}
  user={user}
/>
```

### Fashion-Specific Components

```tsx
// ProductCard - Displays a single product
<ProductCard
  product={product}
  onTryOn={handleTryOn}
  onAddToCart={handleAddToCart}
  size="sm" | "md" | "lg"
/

// OutfitCard - Displays an outfit composition
<OutfitCard
  outfit={outfit}
  onTryOn={handleTryOn}
  onSave={handleSave}
  onShare={handleShare}
/>

// TryOnCanvas - The core try-on experience
<TryOnCanvas
  userPhoto={userPhoto}
  product={product}
  onGenerated={handleGenerated}
  onError={handleError}
/>

// StyleDNAHeatMap - Visual representation of StyleDNA
<StyleDNAHeatMap
  user={user}
  segments={segments}
  onSegmentClick={handleClick}
/>

// OutfitBuilder - Drag-and-drop outfit composition
<OutfitBuilder
  items={wardrobeItems}
  onOutfitCreated={handleCreate}
/>

// ChatBubble - AI/ user chat bubble with embedded widgets
<ChatBubble
  message={message}
  sender="ai" | "user"
  actions={chatActions}
  isLoading={false}
/>

// GlowUpResultCard - Before/after card for glow-up suggestions
<GlowUpResultCard
  before={beforeItems}
  after={afterItems}
  onTryOnRecommended={handleTryOnRecommended}
/>
```

### Data & Feedback

```tsx
// StatCard - Dashboard analytics card
<StatCard
  title="Total Sales"
  value={formatMoney(totalSales)}
  change={+12.5}
  trend="up" | "down" | "neutral"
/>

// OrderStatusBadge - Visual order status
<OrderStatusBadge
  status="pending" | "shipped" | "delivered" | "cancelled"
/>

// NotificationPanel - System and AI notifications
<NotificationPanel
  notifications={notifications}
  onActionClick={handleAction}
/>

// EmptyState - When a list/page is empty
<EmptyState
  title="Your wardrobe is empty"
  description="Upload your first items to start styling!"
  action={{ label: 'Upload Items', onClick: handleUpload }}
/>
```

## Accessibility of Components

All components follow these rules:
- ARIA labels on every interactive element
- Keyboard navigation (Tab, Enter, Escape, Arrow keys)
- Focus management (visible focus indicators)
- Screen reader text (whenever icons alone exist)
- `prefers-reduced-motion` support