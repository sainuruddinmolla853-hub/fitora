import { createClient } from '@/lib/supabase/server'
import { WardrobeUploadForm } from './upload-form'
import { redirect } from 'next/navigation'
import AppNav from '@/components/layout/AppNav'
import Link from 'next/link'

const UNKNOWN_PATTERNS = ['unknown', 'unknown garment', 'n/a', 'none', 'null', 'undefined', '']

function normalizeName(value: string | null | undefined): string {
  if (!value || UNKNOWN_PATTERNS.includes(value.toLowerCase().trim())) return 'Pending Analysis'
  return value
}

function normalizeCategory(value: string | null | undefined): string {
  if (!value || UNKNOWN_PATTERNS.includes(value.toLowerCase().trim())) return 'Needs tagging'
  return value
}

function normalizeColor(value: string | null | undefined): string {
  if (!value || UNKNOWN_PATTERNS.includes(value.toLowerCase().trim())) return 'Color pending'
  return value
}

function normalizeMaterial(value: string | null | undefined): string {
  if (!value || UNKNOWN_PATTERNS.includes(value.toLowerCase().trim())) return 'Material pending'
  return value
}

export default async function WardrobePage() {
  const supabase = await createClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect('/login')
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('is_onboarded')
    .eq('id', user.id)
    .single()

  if (!profile?.is_onboarded) {
    redirect('/onboarding')
  }

  const { data: items } = await supabase
    .from('wardrobe_items')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const itemsWithUrls = await Promise.all((items ?? []).map(async (item: { id?: string; image_url?: string; item_name?: string; name?: string; category?: string; color?: string; material?: string;[key: string]: unknown }) => {
    let publicUrl = null
    if (item.image_url) {
      const { data, error } = await supabase.storage.from('wardrobe-uploads').createSignedUrl(item.image_url, 3600)
      if (!error && data) {
        publicUrl = data.signedUrl
      }
    }

    return {
      ...item,
      public_url: publicUrl,
      display_name: normalizeName(item.item_name ?? item.name),
      display_category: normalizeCategory(item.category),
      display_color: normalizeColor(item.color),
      display_material: normalizeMaterial(item.material),
    }
  }))

  const itemCount = itemsWithUrls.length

  const HERO_CHIPS = ['Private closet', 'Style memory', 'Outfit context', 'Aura-ready']

  const STATS = [
    {
      label: 'Wardrobe Items',
      value: String(itemCount),
      description: 'Saved pieces in your private closet memory.',
    },
    {
      label: 'Memory Status',
      value: 'Active',
      description: 'Aura can use your wardrobe context after upload.',
    },
    {
      label: 'Image Access',
      value: 'Private',
      description: 'Signed image links, not public storage.',
    },
    {
      label: 'Next Step',
      value: 'Style',
      description: 'Use Aura or outfit guidance after adding pieces.',
    },
  ]

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--fitora-black)' }}>
      <AppNav />

      <style>{`
        .wardrobe-item-card:hover {
          border-color: var(--stroke-gold) !important;
        }
      `}</style>

      <div className="ambient-bg" />
      <div className="luxury-noise" />

      <main className="section-shell relative z-10 pb-24 pt-10 md:pt-16">

        {/* ── Hero ── */}
        <section className="mb-16 md:mb-20">
          <p className="eyebrow mb-4">Private Wardrobe Memory</p>

          <h1 className="headline champagne-text mb-5" style={{ maxWidth: '38rem' }}>
            Wardrobe Intelligence
          </h1>

          <p
            className="max-w-xl leading-relaxed"
            style={{ color: 'var(--text-soft)', fontSize: '0.95rem' }}
          >
            Your closet becomes private fashion memory — helping Aura understand what you
            own, what works, what repeats, and what your style is missing.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {HERO_CHIPS.map((chip) => (
              <span
                key={chip}
                className="inline-block rounded-full px-3.5 py-1"
                style={{
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase' as const,
                  color: 'var(--fitora-champagne)',
                  background: 'rgba(191,160,106,0.08)',
                  border: '1px solid rgba(191,160,106,0.18)',
                }}
              >
                {chip}
              </span>
            ))}
          </div>
        </section>

        {/* ── Intelligence summary ── */}
        <section className="mb-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="luxury-card px-5 py-5"
                style={{ borderColor: 'var(--stroke-soft)' }}
              >
                <p
                  className="mb-1"
                  style={{
                    fontSize: '0.62rem',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase' as const,
                    color: 'var(--fitora-champagne)',
                  }}
                >
                  {stat.label}
                </p>
                <p
                  className="editorial-title"
                  style={{
                    fontSize: '1.45rem',
                    fontWeight: 600,
                    color: 'var(--fitora-pearl)',
                    lineHeight: 1.2,
                  }}
                >
                  {stat.value}
                </p>
                <p className="mt-1.5" style={{ fontSize: '0.76rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="fine-divider mb-16" />

        {/* ── Upload panel ── */}
        <section className="mb-16">
          <div className="glass-panel px-6 py-8 sm:px-8 sm:py-10">
            <p
              className="mb-1"
              style={{
                fontSize: '0.62rem',
                fontWeight: 700,
                letterSpacing: '0.16em',
                textTransform: 'uppercase' as const,
                color: 'var(--fitora-champagne)',
              }}
            >
              Add wardrobe memory
            </p>
            <p
              className="editorial-title mb-6"
              style={{
                fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                fontWeight: 500,
                color: 'var(--fitora-pearl)',
                lineHeight: 1.2,
              }}
            >
              Upload a clothing item so FITORA can begin learning your real colors,
              categories, materials, and outfit context.
            </p>

            <div className="mb-6">
              <p
                className="mb-2.5"
                style={{
                  fontSize: '0.66rem',
                  fontWeight: 600,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase' as const,
                  color: 'var(--text-muted)',
                }}
              >
                What to upload first?
              </p>
              <div className="mb-3 flex flex-wrap gap-2">
                {['Everyday top', 'Favorite jeans', 'Shoes', 'Outerwear'].map((suggestion) => (
                  <span
                    key={suggestion}
                    className="inline-block rounded-full px-3 py-0.5"
                    style={{
                      fontSize: '0.64rem',
                      fontWeight: 500,
                      letterSpacing: '0.04em',
                      color: 'var(--text-muted)',
                      background: 'rgba(255,252,246,0.04)',
                      border: '1px solid var(--stroke-soft)',
                    }}
                  >
                    {suggestion}
                  </span>
                ))}
              </div>
              <p style={{ fontSize: '0.76rem', color: 'var(--text-faint)', lineHeight: 1.6 }}>
                Start with pieces you wear often. Aura becomes more useful when your wardrobe
                memory reflects your real daily style.
              </p>
            </div>

            <WardrobeUploadForm />

            <div
              className="mt-6 flex items-center gap-3 rounded-lg px-4 py-3"
              style={{
                background: 'rgba(191,160,106,0.04)',
                border: '1px solid rgba(191,160,106,0.14)',
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ width: '1rem', height: '1rem', color: 'var(--fitora-aged-gold)', flexShrink: 0 }}
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              <div>
                <p style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.06em', color: 'var(--fitora-champagne)' }}>
                  Private signed image access
                </p>
                <p style={{ fontSize: '0.66rem', color: 'var(--text-faint)', lineHeight: 1.5, marginTop: '0.1rem' }}>
                  Your wardrobe images stay private and are displayed through temporary signed links.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Empty state ── */}
        {itemCount === 0 ? (
          <section className="mb-16">
            <div
              className="glass-panel flex flex-col items-center px-8 py-14 text-center sm:px-12"
              style={{ borderColor: 'var(--stroke-gold)' }}
            >
              <div
                className="mb-6 flex h-16 w-16 items-center justify-center rounded-full"
                style={{
                  background: 'rgba(191,160,106,0.08)',
                  border: '1px solid rgba(191,160,106,0.22)',
                }}
              >
                <span
                  className="editorial-title select-none"
                  style={{ fontSize: '1.55rem', color: 'var(--fitora-aged-gold)', fontWeight: 600 }}
                >
                  F
                </span>
              </div>

              <h2
                className="editorial-title mb-3"
                style={{
                  fontSize: 'clamp(1.15rem, 2.8vw, 1.55rem)',
                  fontWeight: 500,
                  color: 'var(--fitora-pearl)',
                  lineHeight: 1.15,
                }}
              >
                Your wardrobe memory is waiting.
              </h2>

              <p
                className="max-w-md"
                style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.65 }}
              >
                Upload your first item to help Aura understand your real style, colors,
                categories, and outfit possibilities.
              </p>
            </div>
          </section>
        ) : (
          <>
            {/* ── Intelligence CTA ── */}
            <section className="mb-14">
              <div className="glass-panel px-6 py-8 sm:px-8 sm:py-10">
                <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-lg">
                    <h2
                      className="editorial-title mb-2"
                      style={{
                        fontSize: 'clamp(1.15rem, 2.8vw, 1.55rem)',
                        fontWeight: 500,
                        color: 'var(--fitora-pearl)',
                        lineHeight: 1.15,
                      }}
                    >
                      Your closet is becoming intelligence.
                    </h2>
                    <p
                      className="mb-4"
                      style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.65 }}
                    >
                      Every saved item gives Aura more context for outfit guidance, color
                      pairing, occasion matching, and smarter shopping decisions.
                    </p>

                    <ul className="space-y-1.5" style={{ fontSize: '0.8rem', color: 'var(--text-soft)' }}>
                      {[
                        'Better outfit context',
                        'Smarter shopping decisions',
                        'More personal recommendations',
                      ].map((point) => (
                        <li key={point} className="flex items-center gap-2.5">
                          <span
                            className="inline-block h-1 w-1 shrink-0 rounded-full"
                            style={{ background: 'var(--fitora-aged-gold)' }}
                          />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col">
                    <Link
                      href="/aura"
                      className="glass-button px-6 py-3 text-center"
                    >
                      Ask Aura to Style Your Closet
                    </Link>
                    <Link
                      href="/tryon"
                      className="ghost-button px-6 py-3 text-center"
                    >
                      Try Your Look
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            <div className="fine-divider mb-14" />

            {/* ── Section heading ── */}
            <div className="mb-8 flex items-end justify-between">
              <div>
                <p className="eyebrow mb-1.5">Closet Memory</p>
                <h2
                  className="editorial-title"
                  style={{
                    fontSize: 'clamp(1.3rem, 2.8vw, 1.75rem)',
                    fontWeight: 500,
                    color: 'var(--fitora-pearl)',
                    lineHeight: 1.1,
                  }}
                >
                  {itemCount} {itemCount === 1 ? 'piece' : 'pieces'} saved
                </h2>
              </div>
            </div>

            {/* ── Closet grid ── */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
              {itemsWithUrls.map((item) => (
                <article
                  key={item.id ?? item.image_url ?? item.display_name}
                  className="wardrobe-item-card group luxury-card flex flex-col overflow-hidden transition-[border-color,transform] duration-300 hover:-translate-y-0.5"
                  style={{
                    borderColor: 'var(--stroke-soft)',
                  }}
                >

                  <div
                    className="relative aspect-[4/5] overflow-hidden"
                    style={{ background: 'rgba(255,252,246,0.03)' }}
                  >
                    {item.public_url ? (
                      <img
                        src={item.public_url}
                        alt={`${item.display_name} — ${item.display_category}`}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    ) : (
                      <div
                        className="absolute inset-0 flex flex-col items-center justify-center gap-2"
                      >
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-full"
                          style={{
                            background: 'rgba(191,160,106,0.06)',
                            border: '1px solid rgba(191,160,106,0.14)',
                          }}
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            className="h-4.5 w-4.5"
                            style={{ color: 'var(--fitora-aged-gold)', width: '1.125rem', height: '1.125rem' }}
                          >
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <path d="m21 15-5-5L5 21" />
                          </svg>
                        </div>
                        <span style={{ fontSize: '0.72rem', color: 'var(--text-faint)' }}>
                          Image unavailable
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
                    <h3
                      className="truncate"
                      title={item.display_name}
                      style={{
                        fontFamily: 'var(--font-cormorant), Georgia, serif',
                        fontSize: '1.08rem',
                        fontWeight: 600,
                        color: 'var(--fitora-pearl)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {item.display_name}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span
                        className="inline-block rounded-full px-2.5 py-0.5"
                        style={{
                          fontSize: '0.62rem',
                          fontWeight: 600,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase' as const,
                          color: 'var(--fitora-champagne)',
                          background: 'rgba(191,160,106,0.08)',
                          border: '1px solid rgba(191,160,106,0.16)',
                        }}
                      >
                        {item.display_category}
                      </span>
                    </div>

                    <p
                      className="mt-2 truncate capitalize"
                      style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}
                    >
                      {item.display_color} · {item.display_material}
                    </p>

                    <div className="fine-divider mt-auto pt-4">
                      <Link
                        href="/tryon"
                        className="ghost-button w-full px-4 py-2 text-center"
                        style={{ fontSize: '0.68rem' }}
                      >
                        Style this item
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {/* ── Footer trust line ── */}
        <div className="mt-20 text-center">
          <p
            style={{
              fontSize: '0.58rem',
              fontWeight: 500,
              letterSpacing: '0.2em',
              textTransform: 'uppercase' as const,
              color: 'var(--text-faint)',
            }}
          >
            Private&nbsp;&nbsp;·&nbsp;&nbsp;Encrypted&nbsp;&nbsp;·&nbsp;&nbsp;Intelligent
          </p>
        </div>
      </main>
    </div>
  )
}
