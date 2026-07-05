'use client'

import { motion } from 'framer-motion'
import type { AuraMode } from '@/lib/aura/types'
import { AURA_MODES } from '@/lib/aura/constants'
import { ShieldIcon } from './AuraIcons'

interface AuraIntelligencePanelProps {
  mode: AuraMode
  firstName: string
}

const cardVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.08, ease: 'easeOut' as const },
  }),
}

const PERSONALIZATION_STEPS = [
  { label: 'Complete StyleDNA', description: 'Define your archetype, fit, and color direction' },
  { label: 'Upload wardrobe pieces', description: 'Give Aura context about what you own' },
  { label: 'Ask Aura for your first style plan', description: 'Start building personalized guidance' },
]

const AURA_HELPS = [
  'Outfit decisions',
  'Wardrobe combinations',
  'Style upgrade plans',
  'Confidence and first impression styling',
]

/**
 * Right intelligence panel — shows personalization progress, current mode,
 * capabilities overview, and privacy note as premium glass cards.
 */
export default function AuraIntelligencePanel({ mode, firstName }: AuraIntelligencePanelProps) {
  const currentMode = AURA_MODES.find((m) => m.key === mode)

  return (
    <div className="flex flex-col gap-4 p-5 overflow-y-auto h-full">
      {/* ── Personalization Progress Card ──────────── */}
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
          Personalization Progress
        </p>
        <div className="space-y-3.5">
          {PERSONALIZATION_STEPS.map((step, idx) => (
            <div key={step.label} className="flex items-start gap-3">
              {/* Step indicator — unfilled circle */}
              <div
                className="shrink-0 mt-0.5"
                style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '50%',
                  border: '1.5px solid rgba(202, 138, 4, 0.3)',
                  background: 'transparent',
                }}
              />
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-montserrat), sans-serif',
                    fontSize: '0.72rem',
                    fontWeight: 500,
                    color: 'rgba(255, 255, 255, 0.55)',
                    lineHeight: 1.4,
                  }}
                >
                  {step.label}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--font-montserrat), sans-serif',
                    fontSize: '0.62rem',
                    fontWeight: 400,
                    color: 'rgba(255, 255, 255, 0.25)',
                    lineHeight: 1.5,
                    marginTop: '2px',
                  }}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Current Mode Card ──────────────────────── */}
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
          Current Mode
        </p>
        <p
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.82rem',
            fontWeight: 500,
            color: 'rgba(255, 255, 255, 0.7)',
            lineHeight: 1.4,
            marginBottom: '6px',
          }}
        >
          {currentMode?.label || 'Aura Stylist'}
        </p>
        <p
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.68rem',
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.35)',
            lineHeight: 1.6,
          }}
        >
          {currentMode?.description || 'Daily outfits, color, fit, occasion advice'}
        </p>
      </motion.div>

      {/* ── What Aura Can Help With ────────────────── */}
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
          className="uppercase tracking-[0.15em] mb-4"
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.58rem',
            fontWeight: 600,
            color: 'rgba(202, 138, 4, 0.6)',
          }}
        >
          What Aura Can Help With
        </p>
        <div className="space-y-2.5">
          {AURA_HELPS.map((item) => (
            <div key={item} className="flex items-center gap-2.5">
              <span
                className="inline-block shrink-0"
                style={{
                  width: '4px',
                  height: '4px',
                  borderRadius: '50%',
                  background: 'rgba(202, 138, 4, 0.4)',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-montserrat), sans-serif',
                  fontSize: '0.72rem',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.5)',
                }}
              >
                {item}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Privacy Card ───────────────────────── */}
      <motion.div
        custom={3}
        initial="hidden"
        animate="visible"
        variants={cardVariants}
        className="rounded-xl px-4 py-3 flex items-start gap-2.5"
        style={{
          background: 'rgba(255, 255, 255, 0.015)',
          border: '1px solid rgba(255, 255, 255, 0.04)',
        }}
      >
        <span style={{ color: 'rgba(202, 138, 4, 0.4)', marginTop: '1px' }}>
          <ShieldIcon size={13} />
        </span>
        <p
          style={{
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontSize: '0.64rem',
            fontWeight: 400,
            color: 'rgba(255, 255, 255, 0.3)',
            lineHeight: 1.6,
          }}
        >
          Your style context stays attached to your FITORA account.
        </p>
      </motion.div>
    </div>
  )
}
