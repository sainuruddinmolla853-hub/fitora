'use client'

import { Suspense } from 'react'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import AppNav from '@/components/layout/AppNav'

type Theme = 'dark' | 'light'
type SortOption = 'relevance' | 'newest' | 'price_asc' | 'price_desc'

type Product = {
  id: string
  name: string
  category: string
  sizes: string[]
  price: number
  brand: string
  image: string
  createdAt: string
  tags: string[]
}

const FALLBACK_PRODUCTS: Product[] = [
  {
    id: '101',
    name: 'Noir Tailored Blazer',
    category: 'Jacket',
    sizes: ['S', 'M', 'L'],
    price: 129,
    brand: 'Fitora Studio',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-04-21T12:00:00.000Z',
    tags: ['blazer', 'formal', 'classic'],
  },
  {
    id: '102',
    name: 'Ivory Evening Dress',
    category: 'Dresses',
    sizes: ['S', 'M'],
    price: 169,
    brand: 'Luxe Loom',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-05-01T12:00:00.000Z',
    tags: ['dress', 'party', 'evening'],
  },
  {
    id: '103',
    name: 'Urban Street Jacket',
    category: 'Jacket',
    sizes: ['M', 'L', 'XL'],
    price: 119,
    brand: 'Northline',
    image: 'https://images.unsplash.com/photo-1516826957135-700dedea698c?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-03-20T12:00:00.000Z',
    tags: ['street', 'jacket', 'layer'],
  },
  {
    id: '104',
    name: 'Classic Silk Shirt',
    category: 'Top',
    sizes: ['S', 'M', 'L', 'XL'],
    price: 89,
    brand: 'Maison Eight',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-05-03T12:00:00.000Z',
    tags: ['shirt', 'silk', 'minimal'],
  },
  {
    id: '105',
    name: 'Rosette Saree Glow',
    category: 'Saree',
    sizes: ['M', 'L', 'XL'],
    price: 199,
    brand: 'Aarunya',
    image: 'https://images.unsplash.com/photo-1610030469668-8e9f3f4b27f6?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-04-29T12:00:00.000Z',
    tags: ['saree', 'traditional', 'occasion'],
  },
  {
    id: '106',
    name: 'Slate Knit Top',
    category: 'Top',
    sizes: ['S', 'M', 'L'],
    price: 59,
    brand: 'Fitora Studio',
    image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-04-11T12:00:00.000Z',
    tags: ['top', 'casual', 'daily'],
  },
  {
    id: '107',
    name: 'Midnight Pleat Dress',
    category: 'Dresses',
    sizes: ['S', 'M', 'L'],
    price: 149,
    brand: 'Luxe Loom',
    image: 'https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-04-19T12:00:00.000Z',
    tags: ['dress', 'pleated', 'premium'],
  },
  {
    id: '108',
    name: 'Azure Denim Jacket',
    category: 'Jacket',
    sizes: ['M', 'L', 'XL'],
    price: 109,
    brand: 'Northline',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=80',
    createdAt: '2026-02-16T12:00:00.000Z',
    tags: ['jacket', 'denim', 'layering'],
  },
]

const CATEGORIES = ['All', 'Dresses', 'Top', 'Jacket', 'Saree']
const SIZES = ['S', 'M', 'L', 'XL']

function ProductLibraryPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    const stored = localStorage.getItem('fitora_theme')
    return stored === 'light' ? 'light' : 'dark'
  })

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const initialCategory = searchParams.get('category')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    initialCategory && CATEGORIES.includes(initialCategory) ? initialCategory : null
  )
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [minPrice, setMinPrice] = useState<number | null>(null)
  const [maxPrice, setMaxPrice] = useState<number | null>(null)
  const [sortOption, setSortOption] = useState<SortOption>('relevance')

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)
  const [mobileDraftCategory, setMobileDraftCategory] = useState<string | null>(selectedCategory)
  const [mobileDraftSize, setMobileDraftSize] = useState<string | null>(selectedSize)
  const [mobileDraftMinPrice, setMobileDraftMinPrice] = useState<number | null>(minPrice)
  const [mobileDraftMaxPrice, setMobileDraftMaxPrice] = useState<number | null>(maxPrice)

  useEffect(() => {
    localStorage.setItem('fitora_theme', theme)
  }, [theme])

  useEffect(() => {
    let mounted = true

    async function loadProducts() {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch('/api/products')
        const payload = await response.json()

        if (!response.ok) {
          throw new Error('Request failed')
        }

        const list = Array.isArray(payload) ? payload : payload?.products
        if (!Array.isArray(list)) {
          throw new Error('Invalid schema')
        }

        if (mounted) setProducts(list as Product[])
      } catch {
        if (mounted) {
          setProducts(FALLBACK_PRODUCTS)
          setError('Failed to load products. Please check your connection.')
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadProducts()
    return () => {
      mounted = false
    }
  }, [])

  const filteredProducts = useMemo(() => {
    let next = [...products]

    if (searchTerm.trim()) {
      const needle = searchTerm.trim().toLowerCase()
      next = next.filter(
        (product) =>
          product.name.toLowerCase().includes(needle) ||
          product.category.toLowerCase().includes(needle) ||
          product.brand.toLowerCase().includes(needle) ||
          product.tags.some((tag) => tag.toLowerCase().includes(needle))
      )
    }

    if (selectedCategory && selectedCategory !== 'All') {
      next = next.filter((product) => product.category === selectedCategory)
    }

    if (selectedSize) {
      next = next.filter((product) => product.sizes.includes(selectedSize))
    }

    if (minPrice !== null) {
      next = next.filter((product) => product.price >= minPrice)
    }

    if (maxPrice !== null) {
      next = next.filter((product) => product.price <= maxPrice)
    }

    if (sortOption === 'newest') {
      next.sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt))
    } else if (sortOption === 'price_asc') {
      next.sort((a, b) => a.price - b.price)
    } else if (sortOption === 'price_desc') {
      next.sort((a, b) => b.price - a.price)
    }

    return next
  }, [maxPrice, minPrice, products, searchTerm, selectedCategory, selectedSize, sortOption])

  function clearFilters() {
    setSearchTerm('')
    setSelectedCategory(null)
    setSelectedSize(null)
    setMinPrice(null)
    setMaxPrice(null)
    setSortOption('relevance')
    setMobileDraftCategory(null)
    setMobileDraftSize(null)
    setMobileDraftMinPrice(null)
    setMobileDraftMaxPrice(null)
  }

  function applyMobileFilters() {
    setSelectedCategory(mobileDraftCategory)
    setSelectedSize(mobileDraftSize)
    setMinPrice(mobileDraftMinPrice)
    setMaxPrice(mobileDraftMaxPrice)
    setMobileFilterOpen(false)
  }

  function goTryOn(product: Product) {
    const token = localStorage.getItem('fitora_token')
    const target = `/tryon?product=${product.id}`
    if (!token) {
      router.push(`/login?next=${encodeURIComponent(target)}`)
      return
    }
    router.push(target)
  }

  const palette =
    theme === 'dark'
      ? {
          page: 'text-white bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(168,85,247,0.20),transparent_36%),linear-gradient(165deg,#070d1b_0%,#121b33_48%,#1f1a3a_100%)]',
          shell: 'bg-white/10 border-white/15',
          panel: 'bg-black/25 border-white/15',
          muted: 'text-slate-300',
          textInput: 'bg-white/8 border-white/20 placeholder:text-slate-300',
          button: 'bg-white/8 border-white/20 hover:bg-white/15',
        }
      : {
          page: 'text-slate-900 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.35),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)]',
          shell: 'bg-white/85 border-slate-300/80',
          panel: 'bg-white/90 border-slate-300/80',
          muted: 'text-slate-600',
          textInput: 'bg-white border-slate-300 placeholder:text-slate-400',
          button: 'bg-white border-slate-300 hover:bg-slate-50',
        }

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <AppNav />

      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 md:px-8 md:pt-12">
        <section className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Your Outfit Library</h1>
          <p className={`mt-3 max-w-2xl text-sm md:text-base ${palette.muted}`}>
            Browse, filter, and try on hundreds of curated looks.
          </p>
        </section>

        <section className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-md">
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search outfits, brands, categories..."
              className={`h-11 w-full rounded-full border px-4 pr-10 text-sm outline-none ${palette.textInput}`}
            />
            {searchTerm ? (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm opacity-70 hover:opacity-100"
              >
                x
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sortOption}
              onChange={(event) => setSortOption(event.target.value as SortOption)}
              className={`h-11 rounded-full border px-4 text-sm outline-none ${palette.textInput}`}
            >
              <option value="relevance">Relevance</option>
              <option value="newest">Newest</option>
              <option value="price_asc">Price Low to High</option>
              <option value="price_desc">Price High to Low</option>
            </select>
            <button
              type="button"
              onClick={() => setMobileFilterOpen((prev) => !prev)}
              className={`h-11 rounded-full border px-4 text-sm md:hidden ${palette.button}`}
            >
              Filter
            </button>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <aside className={`hidden rounded-2xl border p-5 backdrop-blur-xl xl:col-span-3 xl:block ${palette.panel}`}>
            <h2 className="text-sm font-semibold uppercase tracking-[0.1em]">Filters</h2>

            <div className="mt-5">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em]">Category</p>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category || (!selectedCategory && category === 'All')
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category === 'All' ? null : category)}
                      className={`rounded-full border px-3 py-1.5 text-xs ${active ? 'border-violet-300 bg-violet-500/20' : palette.button}`}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="mt-5">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.12em]">Size</p>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize((prev) => (prev === size ? null : size))}
                    className={`rounded-full border px-3 py-1.5 text-xs ${
                      selectedSize === size ? 'border-violet-300 bg-violet-500/20' : palette.button
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2">
              <input
                type="number"
                min={0}
                value={minPrice ?? ''}
                onChange={(event) =>
                  setMinPrice(event.target.value === '' ? null : Number(event.target.value))
                }
                placeholder="Min $"
                className={`h-10 rounded-xl border px-3 text-xs outline-none ${palette.textInput}`}
              />
              <input
                type="number"
                min={0}
                value={maxPrice ?? ''}
                onChange={(event) =>
                  setMaxPrice(event.target.value === '' ? null : Number(event.target.value))
                }
                placeholder="Max $"
                className={`h-10 rounded-xl border px-3 text-xs outline-none ${palette.textInput}`}
              />
            </div>

            <div className="mt-5 flex gap-2">
              <button type="button" onClick={clearFilters} className={`h-10 flex-1 rounded-full border text-xs ${palette.button}`}>
                Clear
              </button>
            </div>
          </aside>

          {mobileFilterOpen ? (
            <aside className={`rounded-2xl border p-5 backdrop-blur-xl xl:hidden ${palette.panel}`}>
              <h2 className="text-sm font-semibold uppercase tracking-[0.1em]">Mobile Filters</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {CATEGORIES.map((category) => {
                  const active = mobileDraftCategory === category || (!mobileDraftCategory && category === 'All')
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setMobileDraftCategory(category === 'All' ? null : category)}
                      className={`rounded-full border px-3 py-1.5 text-xs ${active ? 'border-violet-300 bg-violet-500/20' : palette.button}`}
                    >
                      {category}
                    </button>
                  )
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setMobileDraftSize((prev) => (prev === size ? null : size))}
                    className={`rounded-full border px-3 py-1.5 text-xs ${
                      mobileDraftSize === size ? 'border-violet-300 bg-violet-500/20' : palette.button
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  value={mobileDraftMinPrice ?? ''}
                  onChange={(event) =>
                    setMobileDraftMinPrice(event.target.value === '' ? null : Number(event.target.value))
                  }
                  placeholder="Min $"
                  className={`h-10 rounded-xl border px-3 text-xs outline-none ${palette.textInput}`}
                />
                <input
                  type="number"
                  min={0}
                  value={mobileDraftMaxPrice ?? ''}
                  onChange={(event) =>
                    setMobileDraftMaxPrice(event.target.value === '' ? null : Number(event.target.value))
                  }
                  placeholder="Max $"
                  className={`h-10 rounded-xl border px-3 text-xs outline-none ${palette.textInput}`}
                />
              </div>
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={clearFilters} className={`h-10 flex-1 rounded-full border text-xs ${palette.button}`}>
                  Clear
                </button>
                <button type="button" onClick={applyMobileFilters} className="h-10 flex-1 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 text-xs font-semibold text-slate-950">
                  Apply
                </button>
              </div>
            </aside>
          ) : null}

          <div className="xl:col-span-9">
            {loading ? (
              <div className={`rounded-2xl border p-7 text-sm ${palette.panel}`}>Loading products...</div>
            ) : filteredProducts.length === 0 ? (
              <div className={`rounded-2xl border p-7 text-sm ${palette.panel}`}>
                <p className="text-base font-medium">No outfits match your filters.</p>
                <p className={`mt-2 ${palette.muted}`}>Try clearing or relaxing your filters.</p>
                <button type="button" onClick={clearFilters} className={`mt-4 h-10 rounded-full border px-4 text-xs ${palette.button}`}>
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className={`overflow-hidden rounded-2xl border transition duration-200 hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_0_30px_rgba(167,139,250,0.24)] ${palette.panel}`}
                  >
                    <div className="aspect-video overflow-hidden">
                      <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="space-y-2 p-4">
                      <h3 className="text-sm font-medium tracking-wide">{product.name}</h3>
                      <p className={`text-xs ${palette.muted}`}>
                        {product.brand} · {product.category} · ${product.price}
                      </p>
                      <button
                        type="button"
                        onClick={() => goTryOn(product)}
                        className="mt-1 h-10 w-full rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 text-xs font-semibold text-slate-950"
                      >
                        Try On Me
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {error ? <p className="mt-4 text-xs text-red-300">{error}</p> : null}
          </div>
        </section>
      </div>
    </main>
  )
}

// Wrapper to satisfy Next.js static generation (useSearchParams needs Suspense)
export default function ProductLibraryPageWrapper() {
  return (
    <Suspense fallback={<div />}>
      <ProductLibraryPage />
    </Suspense>
  );
}
