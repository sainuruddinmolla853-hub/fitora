'use client'

import { motion } from 'framer-motion'
import { AURA_CAPABILITIES } from '@/lib/aura/constants'
import { ShieldIcon } from './AuraIcons'

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: 'easeOut' as const },
  }),
}

/**
 * Right intelligence panel — shows StyleDNA, wardrobe status, goals,
 * capabilities, and privacy note as premium glass cards.
 * All data is placeholder until real fetching is wired.
 */
export default function AuraIntelligencePanel() {
  return (
    <div className="flex flex-col gap-4 p-5 overflow-y-auto h-full">
      {/* ── StyleDNA Card ──────────────────────── */}
      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="rounded-2xl p-5"
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <p
          className="uppercase tracking-[0.15em] mb-4"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.58rem',
            fontWeight: 600,
            color: 'rgba(202, 138, 4, 0.6)',
          }}
        >
          StyleDNA
        </p>
        <p
          className="mb-4"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.78rem',
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.35)',
            lineHeight: 1.6,
          }}
        >
          StyleDNA not fully loaded
        </p>
        <div className="space-y-2.5">
          {[
            { label: 'Archetype', value: 'Pending' },
            { label: 'Fit preference', value: 'Pending' },
            { label: 'Color direction', value: 'Pending' },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between">
              <span
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: '0.68rem',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.3)',
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: '0.68rem',
                  fontWeight: 500,
                  color: 'rgba(255, 255, 255, 0.18)',
                }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Wardrobe Status Card ───────────────── */}
      <motion.div
        custom={1}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="rounded-2xl p-5"
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <p
          className="uppercase tracking-[0.15em] mb-3"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.58rem',
            fontWeight: 600,
            color: 'rgba(202, 138, 4, 0.6)',
          }}
        >
          Wardrobe Intelligence
        </p>
        <p
          className="mb-3"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.78rem',
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.35)',
            lineHeight: 1.6,
          }}
        >
          Wardrobe context pending
        </p>
        <p
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.68rem',
            fontWeight: 400,
            color: 'rgba(202, 138, 4, 0.4)',
          }}
        >
          Connect your wardrobe to unlock deeper guidance
        </p>
      </motion.div>

      {/* ── Active Goals Card ──────────────────── */}
      <motion.div
        custom={2}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="rounded-2xl p-5"
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <p
          className="uppercase tracking-[0.15em] mb-3"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.58rem',
            fontWeight: 600,
            color: 'rgba(202, 138, 4, 0.6)',
          }}
        >
          Active Goals
        </p>
        <p
          className="mb-2"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.78rem',
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.35)',
            lineHeight: 1.6,
          }}
        >
          No active style goal yet
        </p>
        <p
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.68rem',
            fontWeight: 400,
            color: 'rgba(202, 138, 4, 0.4)',
          }}
        >
          Ask Aura to build a 7-day plan
        </p>
      </motion.div>

      {/* ── Capabilities Card ──────────────────── */}
      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="rounded-2xl p-5"
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        }}
      >
        <p
          className="uppercase tracking-[0.15em] mb-4"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.58rem',
            fontWeight: 600,
            color: 'rgba(202, 138, 4, 0.6)',
          }}
        >
          Capabilities
        </p>
        <div className="space-y-2">
          {AURA_CAPABILITIES.map((cap) => (
            <div key={cap.label} className="flex items-center justify-between">
              <span
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: '0.72rem',
                  fontWeight: 400,
                  color:
                    cap.status === 'active'
                      ? 'rgba(255, 255, 255, 0.5)'
                      : 'rgba(255, 255, 255, 0.2)',
                }}
              >
                {cap.label}
              </span>
              <span
                className="rounded-full px-2 py-0.5"
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: '0.52rem',
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color:
                    cap.status === 'active'
                      ? 'rgba(202, 138, 4, 0.7)'
                      : 'rgba(255, 255, 255, 0.25)',
                  background:
                    cap.status === 'active'
                      ? 'rgba(202, 138, 4, 0.08)'
                      : 'rgba(255, 255, 255, 0.03)',
                }}
              >
                {cap.status === 'active' ? 'Active' : 'Coming next'}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Privacy Card ───────────────────────── */}
      <motion.div
        custom={4}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="rounded-xl px-4 py-3 flex items-start gap-2.5"
        style={{
          background: 'rgba(255, 255, 255, 0.015)',
          border: '1px solid rgba(255, 255, 255, 0.03)',
        }}
      >
        <span style={{ color: 'rgba(202, 138, 4, 0.4)', marginTop: '1px' }}>
          <ShieldIcon size={13} />
        </span>
        <p
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.62rem',
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.2)',
            lineHeight: 1.6,
          }}
        >
          Your style context stays attached to your FITORA account.
        </p>
      </motion.div>
    </div>
  )
}
