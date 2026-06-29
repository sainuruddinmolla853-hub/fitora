'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'

/* ── Data ─────────────────────────────────────────────────────────── */

const pillars = [
  {
    title: 'StyleDNA',
    desc: 'FITORA learns your body context, skin tone direction, lifestyle, budget, taste, confidence level, and fashion goals.',
    bullets: [
      'Body-shape context',
      'Skin tone and color affinity',
      'Lifestyle and climate preference',
      'Budget-aware direction',
      'Confidence goal mapping',
    ],
  },
  {
    title: 'Wardrobe Intelligence',
    desc: 'Upload the clothes you already own. FITORA turns your wardrobe into a searchable intelligence layer.',
    bullets: [
      'Garment recognition',
      'Color and material detection',
      'Wardrobe gap analysis',
      'Outfit compatibility',
      'Rewear potential',
    ],
  },
  {
    title: 'Aura Guidance',
    desc: 'Ask Aura what to wear, why it works, and how to improve the look.',
    bullets: [
      'Why-this-outfit-works',
      'Occasion recommendations',
      'Confidence-building guidance',
      'Daily outfit decisions',
      'Shopping guidance later',
    ],
  },
]

const scoreChips = [
  { label: 'Confidence Match', value: '91%' },
  { label: 'Color Harmony', value: '86%' },
  { label: 'Occasion Fit', value: '89%' },
  { label: 'Body Balance', value: '82%' },
]

const withoutItems = [
  'Random outfit decisions',
  'Clothes bought but not worn',
  'No idea what actually suits you',
  'Confidence changes every day',
  'Shopping based on impulse',
]

const withItems = [
  'Personal StyleDNA',
  'Wardrobe-aware recommendations',
  'Clear outfit reasoning',
  'Confidence-oriented guidance',
  'Smarter future shopping',
]

const featureItems: { name: string; status: 'Core' | 'Coming Soon' }[] = [
  { name: 'StyleDNA Profile', status: 'Core' },
  { name: 'Wardrobe Upload', status: 'Core' },
  { name: 'Aura AI Stylist', status: 'Core' },
  { name: 'Color Compatibility', status: 'Core' },
  { name: 'Body Context Guidance', status: 'Core' },
  { name: 'Occasion Styling', status: 'Core' },
  { name: 'Daily Outfit Recommendation', status: 'Core' },
  { name: 'Confidence Score', status: 'Core' },
  { name: 'Wardrobe Gap Detection', status: 'Core' },
  { name: 'Discover Feed', status: 'Coming Soon' },
  { name: 'Virtual Try-On', status: 'Coming Soon' },
  { name: 'Shopping Assistant', status: 'Coming Soon' },
]

const audiences = [
  'Students building confidence',
  'Young professionals upgrading their look',
  'Creators who need outfit clarity',
  'Budget-conscious shoppers',
  'People who want modest, premium, or global styling',
  'Anyone who owns clothes but still feels unsure what to wear',
]

const trustChips = [
  'Private by default',
  'Built around your data',
  'No public wardrobe',
  'User-controlled style memory',
  'Confidence-first guidance',
]

const dashboardMetrics = [
  { label: 'StyleDNA Score', value: '72', unit: '/ 100' },
  { label: 'Color Harmony', value: 'Warm Neutral', unit: '' },
  { label: 'Wardrobe Readiness', value: '43', unit: '%' },
  { label: 'Confidence Goal', value: 'Mature · Premium · Clean', unit: '' },
]

const footerProduct = [
  { label: 'StyleDNA', href: '#styledna' },
  { label: 'Wardrobe Intelligence', href: '#wardrobe' },
  { label: 'Aura', href: '#aura' },
  { label: 'Discover', href: '#features' },
  { label: 'Virtual Try-On', href: '#features' },
]

const footerCompany = [
  { label: 'About', href: '/about' },
  { label: 'Vision', href: '/about' },
  { label: 'Privacy', href: '/about' },
  { label: 'Contact', href: '/about' },
]

/* ── Motion ───────────────────────────────────────────────────────── */

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, amount: 0.18 } as const,
  transition: { delay, duration: 0.55 },
})

/* ── Page ─────────────────────────────────────────────────────────── */

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--fitora-black)] text-[var(--fitora-pearl)]">
      <div className="ambient-bg -z-10" />
      <div className="luxury-noise" />

      {/* ═══════════════════════════════════════════════════════════
          1. NAVIGATION
      ═══════════════════════════════════════════════════════════ */}
      <nav className="sticky top-0 z-50 pt-4" aria-label="Main navigation">
        <div className="section-shell flex h-20 items-center justify-between rounded-[1.6rem] border border-[var(--stroke-soft)] bg-black/35 px-5 shadow-[0_18px_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-6">
          <a href="#" className="group flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[var(--fitora-aged-gold)] shadow-[0_0_22px_rgba(191,160,106,0.78)]" />
            <span className="text-lg font-semibold tracking-[0.24em] text-[var(--fitora-pearl)] transition-colors group-hover:text-[var(--fitora-bone)] sm:text-xl">
              FITORA
            </span>
          </a>

          <div className="flex items-center gap-1.5 text-sm sm:gap-2.5">
            <a className="ghost-button hidden px-3.5 py-2 lg:inline-flex" href="#intelligence">
              Intelligence
            </a>
            <a className="ghost-button hidden px-3.5 py-2 lg:inline-flex" href="#styledna">
              StyleDNA
            </a>
            <a className="ghost-button hidden px-3.5 py-2 xl:inline-flex" href="#wardrobe">
              Wardrobe
            </a>
            <a className="ghost-button hidden px-3.5 py-2 xl:inline-flex" href="#aura">
              Aura
            </a>
            <Link className="ghost-button hidden px-3.5 py-2 sm:inline-flex" href="/about">
              About
            </Link>
            <Link className="ghost-button px-3.5 py-2" href="/login">
              Login
            </Link>
            <Link className="glass-button px-4 py-2" href="/signup">
              Start
            </Link>
          </div>
        </div>
      </nav>

      <div className="relative z-10">

        {/* ═══════════════════════════════════════════════════════════
            2. HERO
        ═══════════════════════════════════════════════════════════ */}
        <section className="section-shell flex min-h-[calc(100vh-6rem)] flex-col justify-center py-20 text-center">
          <motion.p
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow mb-6"
          >
            Private AI Fashion Intelligence
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 34 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            className="display-title mx-auto max-w-5xl text-[var(--fitora-pearl)]"
          >
            Your style,
            <br />
            <span className="champagne-text">intelligently understood.</span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 0.34, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="group mx-auto mt-10 flex h-7 w-56 cursor-pointer items-center justify-center"
            aria-hidden="true"
          >
            <span className="h-px w-32 origin-center rounded-full bg-gradient-to-r from-transparent via-[var(--fitora-aged-gold)] to-transparent opacity-75 transition-all duration-500 ease-out group-hover:h-[2px] group-hover:w-56 group-hover:opacity-100 group-hover:shadow-[0_0_22px_rgba(191,160,106,0.38)]" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.28, duration: 0.65 }}
            className="mx-auto mt-10 max-w-3xl text-base leading-relaxed text-[var(--text-soft)] sm:text-lg md:text-xl"
          >
            FITORA learns your StyleDNA, wardrobe, body context, lifestyle, budget, and confidence goals
            — then helps you decide what to wear with intelligence, not guesswork.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.42, duration: 0.65 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-4"
          >
            <Link href="/signup" className="glass-button px-8 py-3.5">
              Start StyleDNA
            </Link>
            <a href="#intelligence" className="ghost-button px-8 py-3.5">
              Explore Intelligence
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.65 }}
            className="mt-9 flex flex-wrap justify-center gap-3 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]"
          >
            {['Private by default', 'Built around your data', 'Designed for confidence'].map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            3. INTELLIGENCE PREVIEW
        ═══════════════════════════════════════════════════════════ */}
        <section id="styledna" className="section-shell pb-24">
          <motion.div {...fadeUp()} className="glass-panel p-7 sm:p-10 md:p-12">
            <div className="relative z-10">
              <div className="mb-10 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
                <div>
                  <p className="eyebrow mb-4">Intelligence Preview</p>
                  <h2 className="headline max-w-xl text-[var(--fitora-pearl)]">
                    A private intelligence layer for your personal style.
                  </h2>
                </div>
                <p className="leading-relaxed text-[var(--text-soft)]">
                  FITORA turns your profile, wardrobe, and fashion goals into practical outfit decisions.
                </p>
              </div>

              {/* Dashboard metrics */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {dashboardMetrics.map((metric, i) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm"
                  >
                    <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {metric.label}
                    </p>
                    <p className="mt-3 text-2xl font-semibold tracking-tight text-[var(--fitora-champagne)] sm:text-3xl">
                      {metric.value}
                      {metric.unit && (
                        <span className="ml-1 text-sm font-normal text-[var(--text-muted)]">
                          {metric.unit}
                        </span>
                      )}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Today's recommendation */}
              <motion.div
                {...fadeUp(0.3)}
                className="mt-6 rounded-[1.4rem] border border-[var(--stroke-gold)] bg-[rgba(191,160,106,0.06)] p-6 sm:p-8"
              >
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[var(--fitora-champagne)]">
                  Today&apos;s Recommendation
                </p>
                <p className="mt-4 text-base font-medium leading-relaxed text-[var(--fitora-pearl)]">
                  Ivory base layer, charcoal overshirt, relaxed dark trouser.
                </p>
                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    Why it works
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-soft)]">
                    The ivory brightens your face, the darker outer layer adds vertical structure,
                    and the relaxed trouser keeps the outfit confident without looking forced.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            4. THREE INTELLIGENCE PILLARS
        ═══════════════════════════════════════════════════════════ */}
        <section id="intelligence" className="section-shell pb-28">
          <motion.div {...fadeUp()}>
            <p className="eyebrow mb-4">How FITORA thinks</p>
            <h2 className="headline mb-10 max-w-2xl text-[var(--fitora-pearl)]">
              Three systems working as one style brain.
            </h2>
          </motion.div>

          <div className="grid gap-5 md:grid-cols-3">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.1, duration: 0.52 }}
                className="luxury-card p-6"
              >
                <div className="relative z-10">
                  <p className="eyebrow mb-5">0{i + 1}</p>
                  <h3 className="text-xl font-semibold tracking-tight text-[var(--fitora-pearl)]">
                    {pillar.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                    {pillar.desc}
                  </p>
                  <ul className="mt-5 space-y-2.5">
                    {pillar.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-[var(--text-soft)]"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--fitora-aged-gold)]" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            5. "WHY THIS OUTFIT WORKS" DEMO
        ═══════════════════════════════════════════════════════════ */}
        <section id="aura" className="section-shell pb-28">
          <motion.div {...fadeUp()}>
            <p className="eyebrow mb-4">Aura in action</p>
            <h2 className="headline mb-10 max-w-2xl text-[var(--fitora-pearl)]">
              Not just recommendations. Reasoning.
            </h2>
          </motion.div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* User question */}
            <motion.div {...fadeUp()} className="luxury-card p-6 sm:p-8">
              <div className="relative z-10">
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  You ask
                </p>
                <p className="mt-5 text-lg font-medium leading-snug text-[var(--fitora-pearl)] sm:text-xl">
                  What should I wear for a dinner date without looking overdressed?
                </p>
              </div>
            </motion.div>

            {/* Aura answer */}
            <motion.div {...fadeUp(0.1)} className="glass-panel p-6 sm:p-8">
              <div className="relative z-10">
                <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[var(--fitora-champagne)]">
                  Aura
                </p>
                <p className="mt-5 text-base leading-relaxed text-[var(--fitora-pearl)]">
                  Wear a cream knit base, charcoal overshirt, tapered black trouser, and clean
                  minimal sneakers.
                </p>
                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="text-sm leading-relaxed text-[var(--text-soft)]">
                    The cream brightens your face, the dark outer layer adds structure, and the
                    tapered bottom keeps the look mature without making it too formal.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Score chips */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {scoreChips.map((chip, i) => (
              <motion.div
                key={chip.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08, duration: 0.45 }}
                className="rounded-[1.2rem] border border-white/10 bg-white/[0.04] p-4 text-center backdrop-blur-sm"
              >
                <p className="text-2xl font-semibold tracking-tight text-[var(--fitora-champagne)]">
                  {chip.value}
                </p>
                <p className="mt-1 text-[0.6rem] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {chip.label}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            6. WITHOUT VS WITH FITORA
        ═══════════════════════════════════════════════════════════ */}
        <section id="wardrobe" className="section-shell pb-28">
          <motion.div {...fadeUp()} className="mb-10 text-center">
            <p className="eyebrow mb-4">The difference</p>
            <h2 className="headline mx-auto max-w-2xl text-[var(--fitora-pearl)]">
              Stop guessing. Start dressing with intelligence.
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            {/* Without */}
            <motion.div
              {...fadeUp()}
              className="rounded-[var(--radius-xl)] border border-white/[0.06] bg-white/[0.02] p-6 sm:p-8"
            >
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[var(--text-faint)]">
                Without FITORA
              </p>
              <ul className="mt-6 space-y-4">
                {withoutItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[var(--text-faint)]"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/20" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* With */}
            <motion.div
              {...fadeUp(0.1)}
              className="rounded-[var(--radius-xl)] border border-[var(--stroke-gold)] bg-[rgba(191,160,106,0.05)] p-6 sm:p-8"
            >
              <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[var(--fitora-champagne)]">
                With FITORA
              </p>
              <ul className="mt-6 space-y-4">
                {withItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-[var(--text-soft)]"
                  >
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--fitora-aged-gold)]" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            7. FEATURE GRID
        ═══════════════════════════════════════════════════════════ */}
        <section id="features" className="section-shell pb-28">
          <motion.div {...fadeUp()} className="mb-10 text-center">
            <p className="eyebrow mb-4">Capabilities</p>
            <h2 className="headline mx-auto max-w-2xl text-[var(--fitora-pearl)]">
              Everything your style decisions need.
            </h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featureItems.map((feature, i) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.04, duration: 0.45 }}
                className="luxury-card p-5"
              >
                <div className="relative z-10 flex w-full items-center justify-between gap-3">
                  <p className="text-sm font-medium text-[var(--fitora-pearl)]">{feature.name}</p>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.14em] ${feature.status === 'Core'
                        ? 'border border-[var(--stroke-gold)] bg-[rgba(191,160,106,0.1)] text-[var(--fitora-champagne)]'
                        : 'border border-white/10 bg-white/[0.04] text-[var(--text-faint)]'
                      }`}
                  >
                    {feature.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            8. WHO FITORA IS FOR
        ═══════════════════════════════════════════════════════════ */}
        <section className="section-shell pb-28">
          <motion.div {...fadeUp()} className="mb-10 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
              <p className="eyebrow mb-4">Built for real people</p>
              <h2 className="headline max-w-xl text-[var(--fitora-pearl)]">
                Built for people who want style clarity.
              </h2>
            </div>
            <p className="leading-relaxed text-[var(--text-soft)]">
              FITORA is designed for the moment when you have clothes, but still do not know what
              feels right.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audiences.map((audience, i) => (
              <motion.div
                key={audience}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.06, duration: 0.45 }}
                className="rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.035] p-5 backdrop-blur-sm"
              >
                <p className="text-sm leading-relaxed text-[var(--text-soft)]">{audience}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            9. PRIVACY & TRUST
        ═══════════════════════════════════════════════════════════ */}
        <section className="section-shell pb-28">
          <motion.div {...fadeUp()} className="mx-auto max-w-3xl text-center">
            <p className="eyebrow mb-4">Privacy</p>
            <h2 className="headline text-[var(--fitora-pearl)]">
              Your style data should feel private.
            </h2>
            <p className="mt-6 leading-relaxed text-[var(--text-soft)]">
              Your wardrobe and StyleDNA are personal. FITORA is designed as a private intelligence
              layer, not a public fashion feed.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {trustChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2.5 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            10. FINAL CTA
        ═══════════════════════════════════════════════════════════ */}
        <section className="section-shell pb-24">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.085] to-white/[0.025] p-8 text-center shadow-[0_24px_90px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:p-12">
            <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[var(--fitora-aged-gold)] to-transparent" />
            <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-[rgba(191,160,106,0.15)] blur-3xl" />

            <div className="relative z-10">
              <p className="eyebrow mb-5">Begin</p>
              <h2 className="headline mx-auto max-w-2xl text-[var(--fitora-pearl)]">
                Build your private fashion intelligence layer.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-[var(--text-soft)]">
                Start with StyleDNA, add your wardrobe, and let Aura turn your personal style into
                daily decisions.
              </p>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link href="/signup" className="glass-button px-8 py-3.5">
                  Start StyleDNA
                </Link>
                <Link href="/login" className="ghost-button px-8 py-3.5">
                  Login
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════════════════
            11. FOOTER
        ═══════════════════════════════════════════════════════════ */}
        <footer className="section-shell pb-16 pt-4">
          <div className="fine-divider" />

          <div className="mt-10 grid gap-10 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--fitora-aged-gold)]" />
                <span className="font-semibold tracking-[0.2em] text-[var(--fitora-pearl)]">
                  FITORA
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--text-muted)]">
                Private AI Fashion Intelligence
              </p>
            </div>

            {/* Product */}
            <div>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[var(--text-faint)]">
                Product
              </p>
              <ul className="mt-3 space-y-2.5">
                {footerProduct.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="cursor-pointer text-[var(--text-muted)] transition-colors hover:text-[var(--fitora-pearl)]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[var(--text-faint)]">
                Company
              </p>
              <ul className="mt-3 space-y-2.5">
                {footerCompany.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-[var(--text-muted)] transition-colors hover:text-[var(--fitora-pearl)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Start */}
            <div>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-[var(--text-faint)]">
                Start
              </p>
              <ul className="mt-3 space-y-2.5">
                <li>
                  <Link
                    href="/signup"
                    className="text-[var(--text-muted)] transition-colors hover:text-[var(--fitora-pearl)]"
                  >
                    Build StyleDNA
                  </Link>
                </li>
                <li>
                  <Link
                    href="/login"
                    className="text-[var(--text-muted)] transition-colors hover:text-[var(--fitora-pearl)]"
                  >
                    Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 border-t border-white/[0.06] pt-6 text-center text-[0.6rem] uppercase tracking-[0.2em] text-[var(--text-faint)]">
            FITORA · Private AI Fashion Intelligence
          </div>
        </footer>
      </div>
    </main>
  )
}