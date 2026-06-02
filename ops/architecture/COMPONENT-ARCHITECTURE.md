# Component Architecture

> How components are structured, composed, and rendered in FITORA's frontend.

---

## The 3-Layer Component Stack

We organize the frontend into 3 layers of abstraction that mirror mental load:

### Layer 1: Primitives (shadcn/ui)

```
/components/ui/
├── button.tsx
├── input.tsx
├── select.tsx
├── dialog.tsx
├── table.tsx
├── card.tsx
├── tabs.tsx
├── toast.tsx
├── skeleton.tsx
└── ...
```

**Rule:** Directly from shadcn/ui. Not re-exported. Extended by components in Layer 2.

### Layer 2: Molecules (Reusable Compositions)

```
/components/molecules/
├── ProductCard.tsx
├── SearchBar.tsx
├── UserAvatar.tsx
├── PriceDisplay.tsx
├── LoadingOverlay.tsx
└── ...
```

**Rule:** Composed of 2+ primitives. Reusable across features. Not tied to a single domain.

### Layer 3: Organisms (Domain-Specific)

```
/components/organisms/
├── TryOnCanvas.tsx
├── WardrobeGrid.tsx
├── StyleDNAHeatMap.tsx
├── OutfitBuilder.tsx
├── ClosetUploader.tsx
└── ...
```

**Rule:** Domain-specific. Often contain business logic. Not used outside their feature area.

## Layout & Page Components

### Layout (Structural)

```
/components/layout/
├── Navigation.tsx          → Main nav + search
├── Sidebar.tsx             → Dashboard sub-navigation
├── Footer.tsx              → Global footer
├── AuthProvider.tsx        → Wraps auth context
├── ThemeProvider.tsx       → Wraps theme context
└── AppShell.tsx            → Main app layout shell
```

### Marketing (Public Pages)

```
/components/marketing/
├── HeroSection.tsx
├── FeatureGrid.tsx
├── SocialProof.tsx
├── PricingTable.tsx
└── ...
```

## Rendering Strategically

### Server Components (Default)

Use for data fetching, access to environment variables, and static rendering.

```tsx
// Server Component (default in Next.js App Router)
export default async function DashboardPage() {
  const user = await auth(); // Server-side auth check
  const outfits = await getOutfits(user.id);

  return (
    <main>
      <h1>Welcome, {user.name}</h1>
      <OutfitList outfits={outfits} />
    </main>
  );
}
```

### Client Components (Opt-In)

Use only for interactivity: forms, animations, state.

```tsx
'use client';

// Client Component
export function OutfitList({ outfits }) {
  const [selected, setSelected] = useState(null);

  return (
    <div>
      {outfits.map(o => (
        <button key={o.id} onClick={() => setSelected(o)}>
          {o.name}
        </button>
      ))}
      {selected && <OutfitPreview outfit={selected} />}
    </div>
  );
}
```

## State Distribution

### Zustand (Global Client State)

Only for truly global state that changes cross-component:

```ts
//store/useCartStore.ts
const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (id) => set((state) => ({ items: state.items.filter(i => i.id !== id) })),
  clearCart: () => set({ items: [] }),
}));

//store/useTryOnStore.ts
const useTryOnStore = create((set) => ({
  generatedImages: [],
  selectedProduct: null,
  isGenerating: false,
  // ...
}));
```

### React Context (Rare)

Use for feature-scoped state that doesn't need persistence:

```tsx
// contexts/try-on-context.tsx
const TryOnContext = createContext(null);

// Provider near the feature root, not at app root
```

## Reusability Rules

| Rule | Do | Don't |
|------|----|-------|
| Primitives | Extend shadcn/ui | Re-create from scratch |
| Molecules | Keep domain-agnostic | Embed product logic |
| Organisms | Local to feature | Export globally |
| Styles | Tailwind classes, always | Custom CSS, always |
| Fonts | next/font | Google Fonts link |
| Images | next/image | `<img>` tag |
| Icons | Lucide | Custom SVG inline |
| Animation | Framer Motion | Unvetted libraries |
| State | Zustand over Context | Context for global |
