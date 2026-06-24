'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type Cta = {
    label: string
    href: string
    variant?: 'primary' | 'ghost'
}

type CardData = {
    eyebrow?: string
    title: string
    desc: string
}

type StepData = {
    title: string
    desc: string
}

function CtaLink({ cta }: { cta: Cta }) {
    return (
        <Link
            href={cta.href}
            className={
                cta.variant === 'ghost'
                    ? 'ghost-button px-8 py-3.5'
                    : 'glass-button px-8 py-3.5'
            }
        >
            {cta.label}
        </Link>
    )
}

export function FitoraShell({ children }: { children: ReactNode }) {
    return (
        <main className="relative min-h-screen overflow-hidden bg-[var(--fitora-black)] text-[var(--fitora-pearl)]">
            <div className="ambient-bg -z-10" />
            <div className="luxury-noise" />
            <FitoraNav />
            <div className="relative z-10">{children}</div>
            <FitoraFooter />
        </main>
    )
}

export function FitoraNav() {
    return (
        <nav className="sticky top-0 z-50 pt-4">
            <div className="section-shell flex h-20 items-center justify-between rounded-[1.6rem] border border-[var(--stroke-soft)] bg-black/35 px-5 shadow-[0_18px_70px_rgba(0,0,0,0.28)] backdrop-blur-2xl sm:px-6">
                <Link href="/" className="group flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-[var(--fitora-aged-gold)] shadow-[0_0_22px_rgba(191,160,106,0.78)]" />
                    <span className="text-lg font-semibold tracking-[0.24em] text-[var(--fitora-pearl)] transition-colors group-hover:text-[var(--fitora-bone)] sm:text-xl">
                        FITORA
                    </span>
                </Link>

                <div className="flex items-center gap-2 text-sm sm:gap-4">
                    <Link className="ghost-button hidden px-4 py-2 md:inline-flex" href="/features">
                        Intelligence
                    </Link>
                    <Link className="ghost-button hidden px-4 py-2 sm:inline-flex" href="/about">
                        About
                    </Link>
                    <Link className="ghost-button px-4 py-2" href="/login">
                        Login
                    </Link>
                    <Link className="glass-button px-4 py-2" href="/onboarding">
                        Start
                    </Link>
                </div>
            </div>
        </nav>
    )
}

export function FitoraFooter() {
    return (
        <footer className="section-shell pb-20">
            <div className="fine-divider flex flex-col gap-4 pt-8 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
                <p>FITORA Fashion Intelligence OS</p>
                <p>StyleDNA · Wardrobe Memory · Aura Guidance</p>
            </div>
        </footer>
    )
}

export function PremiumHero({
    eyebrow,
    title,
    accent,
    description,
    ctas,
    tags,
    compact = false,
}: {
    eyebrow: string
    title: string
    accent: string
    description: string
    ctas?: Cta[]
    tags?: string[]
    compact?: boolean
}) {
    return (
        <section
            className={`section-shell flex flex-col justify-center text-center ${compact ? 'py-24 sm:py-28' : 'min-h-[calc(100vh-6rem)] py-20'
                }`}
        >
            <motion.p
                initial={{ opacity: 0, y: 26 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="eyebrow mb-6"
            >
                {eyebrow}
            </motion.p>

            <motion.h1
                initial={{ opacity: 0, y: 34 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
                className="display-title mx-auto max-w-5xl text-[var(--fitora-pearl)]"
            >
                {title}
                <br />
                <span className="champagne-text">{accent}</span>
            </motion.h1>

            <motion.div
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ delay: 0.34, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="mx-auto mt-10 h-px w-32 origin-center bg-gradient-to-r from-transparent via-[var(--fitora-aged-gold)] to-transparent"
            />

            <motion.p
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.65 }}
                className="mx-auto mt-10 max-w-3xl text-base leading-relaxed text-[var(--text-soft)] sm:text-lg md:text-xl"
            >
                {description}
            </motion.p>

            {ctas && ctas.length > 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.42, duration: 0.65 }}
                    className="mt-12 flex flex-wrap items-center justify-center gap-4"
                >
                    {ctas.map((cta) => (
                        <CtaLink key={cta.label} cta={cta} />
                    ))}
                </motion.div>
            ) : null}

            {tags && tags.length > 0 ? (
                <motion.div
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55, duration: 0.65 }}
                    className="mt-9 flex flex-wrap justify-center gap-3 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]"
                >
                    {tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full border border-white/10 bg-white/[0.035] px-4 py-2"
                        >
                            {tag}
                        </span>
                    ))}
                </motion.div>
            ) : null}
        </section>
    )
}

export function PremiumSectionHeader({
    eyebrow,
    title,
    desc,
}: {
    eyebrow: string
    title: string
    desc?: string
}) {
    return (
        <div className="mb-10 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <div>
                <p className="eyebrow mb-4">{eyebrow}</p>
                <h2 className="headline max-w-xl text-[var(--fitora-pearl)]">{title}</h2>
            </div>

            {desc ? <p className="leading-relaxed text-[var(--text-soft)]">{desc}</p> : null}
        </div>
    )
}

export function PremiumCardGrid({ cards }: { cards: CardData[] }) {
    return (
        <div className="grid gap-5 md:grid-cols-3">
            {cards.map((item, i) => (
                <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ delay: i * 0.1, duration: 0.52 }}
                    className="luxury-card p-6"
                >
                    <div className="relative z-10">
                        <p className="eyebrow mb-5">{item.eyebrow ?? `0${i + 1}`}</p>
                        <h3 className="text-xl font-semibold tracking-tight text-[var(--fitora-pearl)]">
                            {item.title}
                        </h3>
                        <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                            {item.desc}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    )
}

export function PremiumSteps({ steps }: { steps: StepData[] }) {
    return (
        <div className="space-y-4">
            {steps.map((item, i) => (
                <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="rounded-[1.6rem] border border-white/10 bg-white/[0.04] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur-sm"
                >
                    <div className="flex gap-5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--stroke-gold)] bg-[rgba(191,160,106,0.1)] text-sm font-semibold text-[var(--fitora-champagne)]">
                            {i + 1}
                        </span>
                        <div>
                            <h3 className="text-lg font-semibold text-[var(--fitora-pearl)]">
                                {item.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                                {item.desc}
                            </p>
                        </div>
                    </div>
                </motion.div>
            ))}
        </div>
    )
}

export function PremiumInfoPage({
    eyebrow,
    title,
    accent,
    description,
    cards,
    ctas,
    closingTitle,
    closingDesc,
}: {
    eyebrow: string
    title: string
    accent: string
    description: string
    cards: CardData[]
    ctas?: Cta[]
    closingTitle?: string
    closingDesc?: string
}) {
    return (
        <FitoraShell>
            <PremiumHero
                compact
                eyebrow={eyebrow}
                title={title}
                accent={accent}
                description={description}
                ctas={ctas}
            />

            <section className="section-shell pb-24">
                <div className="glass-panel p-7 sm:p-10 md:p-12">
                    <div className="relative z-10">
                        <PremiumCardGrid cards={cards} />
                    </div>
                </div>
            </section>

            {closingTitle ? (
                <section className="section-shell pb-24">
                    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.085] to-white/[0.025] p-8 text-center shadow-[0_24px_90px_rgba(0,0,0,0.38)] backdrop-blur-xl sm:p-12">
                        <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[var(--fitora-aged-gold)] to-transparent" />

                        <div className="relative z-10">
                            <p className="eyebrow mb-5">Next step</p>
                            <h2 className="headline mx-auto max-w-2xl text-[var(--fitora-pearl)]">
                                {closingTitle}
                            </h2>

                            {closingDesc ? (
                                <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-[var(--text-soft)]">
                                    {closingDesc}
                                </p>
                            ) : null}

                            {ctas && ctas.length > 0 ? (
                                <div className="mt-10 flex flex-wrap justify-center gap-4">
                                    {ctas.map((cta) => (
                                        <CtaLink key={cta.label} cta={cta} />
                                    ))}
                                </div>
                            ) : null}
                        </div>
                    </div>
                </section>
            ) : null}
        </FitoraShell>
    )
}
