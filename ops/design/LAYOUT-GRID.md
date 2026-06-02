# Layout & Grid

> The spatial foundation of FITORA's UI.

---

## Grid System

FITORA uses a flexible 12-column grid based on CSS Grid. The grid is defined through Tailwind's default grid system with custom extensions.

## Breakpoints

| Name | Min Width | Target |
|------|-----------|--------|
| `sm` | 640px | Small tablets, landscape phones |
| `md` | 768px | Tablets |
| `lg` | 1024px | Desktop |
| `xl` | 1280px | Large desktop |
| `2xl` | 1536px | Extra large screens |

## Container System

```tsx
// Default container (max-width varies by breakpoint)
<Container>
  {children}
</Container>

// Narrow (for reading/text-heavy pages)
<Container variant="narrow">
  {children}
</Container>

// Wide (for dashboards, previews, full layouts)
<Container variant="wide">
  {children}
</Container>

// Full-width (edge-to-edge with inner padding)
<Container variant="full">
  {children}
</Container>
```

## Spacing System

All spacing follows the 8px grid:

```
1  => 4px   (quarter)
2  => 8px   (half)
3  => 12px
4  => 16px  (base)
5  => 20px
6  => 24px
8  => 32px
10 => 40px
12 => 48px
16 => 64px
20 => 80px
24 => 96px
```

## Page Layout Patterns

### Dashboard Layout

```
[Sidebar]  [Header]
           [Main Content Area]
```

```tsx
<DashboardLayout>
  <Sidebar {...} />
  <main className="flex-1">
    <Header {...} />
    <div className="p-6">{children}</div>
  </main>
</DashboardLayout>
```

### Three-Column Layout (Social Feed)

```
[Left Nav]  [Main Feed]  [Right Sidebar]
```

```tsx
<ThreeColumnLayout>
  <LeftSidebar {...} />
  <MainFeed {...} />
  <RightSidebar {...} />
</ThreeColumnLayout>
```

### Centered Content (Auth/Onboarding)

```
[Centered Card (max-w-md)]
```

```tsx
<CenteredLayout maxWidth="md">
  <AuthCard {...} />
</CenteredLayout>
```

## Z-Index Hierarchy

| Z-Index | Layer | Components |
|---------|-------|------------|
| 0 | Base | Default content |
| 10 | Elevated | Sticky headers, floating elements |
| 20 | Overlays | Tooltips, dropdowns, popovers |
| 30 | Backdrops | Modal backdrops |
| 40 | Modals | Dialogs, sheets |
| 50 | Toasts | Notifications |
| 60 | Global | Critical alerts, full-screen loaders |