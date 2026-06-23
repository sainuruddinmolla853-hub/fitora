'use client'

import { useState, useTransition } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { generateStyleDNA } from './actions'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

/* ═══════════════════════════════════════════════════════════════════════
   DESIGN TOKENS  (matching homepage dark-cinematic identity)
═══════════════════════════════════════════════════════════════════════ */

const T = {
  black:       '#0C0A09',
  surface:     '#1C1917',
  pearl:       '#F5F5F4',
  bone:        '#E7E5E4',
  muted:       '#A8A29E',
  faint:       '#78716C',
  gold:        '#CA8A04',
  goldGlow:    'rgba(202,138,4,0.12)',
  goldBorder:  'rgba(202,138,4,0.35)',
  stroke:      'rgba(255,255,255,0.08)',
  strokeSoft:  'rgba(231,229,228,0.20)',
  cardBg:      'rgba(250,250,249,0.04)',
  glassFrom:   'rgba(250,250,249,0.06)',
  glassTo:     'rgba(250,250,249,0.02)',
  shadow:      '0 16px 42px rgba(0,0,0,0.42)',
  goldShadow:  '0 10px 26px rgba(202,138,4,0.28)',
} as const

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]
const TOTAL_STEPS = 12

/* ═══════════════════════════════════════════════════════════════════════
   SIGNAL DEFINITIONS
═══════════════════════════════════════════════════════════════════════ */

const SIGNALS = [
  { id: 'intro',      label: 'Welcome' },
  { id: 'goal',       label: 'Style Goal' },
  { id: 'direction',  label: 'Style Direction' },
  { id: 'fit',        label: 'Fit Comfort' },
  { id: 'body',       label: 'Body Context' },
  { id: 'color',      label: 'Color Comfort' },
  { id: 'lifestyle',  label: 'Lifestyle' },
  { id: 'budget',     label: 'Budget' },
  { id: 'confidence', label: 'Confidence' },
  { id: 'challenge',  label: 'Direction' },
  { id: 'wardrobe',   label: 'Wardrobe' },
  { id: 'review',     label: 'Synthesis' },
] as const

/* ── Step 1 · Style Goals ─────────────────────────────────────────── */

const STYLE_GOALS = [
  'Look more mature',
  'Look more premium',
  'Build confidence',
  'Dress better for college/work',
  'Use my wardrobe better',
  'Shop smarter',
  'Find my real style',
  'Modest but attractive style',
]

/* ── Step 2 · Style Directions ────────────────────────────────────── */

const STYLE_DIRECTIONS = [
  { label: 'Minimal Clean',  value: 'minimalist', kw: ['Clean','Precise','Restrained'],   ctx: 'Daily confidence, professional' },
  { label: 'Street Minimal', value: 'streetwear',  kw: ['Clean','Cool','Confident'],       ctx: 'College, casual dates, daily' },
  { label: 'Smart Casual',   value: 'classic',     kw: ['Sharp','Relaxed','Versatile'],     ctx: 'Work, meetings, dinner' },
  { label: 'Quiet Luxury',   value: 'luxury',      kw: ['Subtle','Refined','Premium'],      ctx: 'Premium everyday, events' },
  { label: 'Classic',        value: 'classic',     kw: ['Timeless','Structured','Polished'], ctx: 'Professional, formal' },
  { label: 'Creative',       value: 'creative',    kw: ['Expressive','Bold','Artistic'],     ctx: 'Creative fields, self-expression' },
  { label: 'Soft Neutral',   value: 'minimalist',  kw: ['Warm','Gentle','Effortless'],       ctx: 'Daily wear, comfort-first' },
  { label: 'Workwear',       value: 'classic',     kw: ['Durable','Functional','Heritage'],  ctx: 'Practical everyday, outdoor' },
  { label: 'Modest Premium', value: 'luxury',      kw: ['Elegant','Covered','Premium'],      ctx: 'Modest occasions, cultural' },
  { label: 'Luxury Casual',  value: 'luxury',      kw: ['Relaxed','Premium','Effortless'],   ctx: 'Travel, weekends, leisure' },
]

/* ── Step 3 · Fit Options ─────────────────────────────────────────── */

const FIT_OPTIONS = [
  { label: 'Slim',       value: 'slim'      as const },
  { label: 'Regular',    value: 'regular'   as const },
  { label: 'Relaxed',    value: 'relaxed'   as const },
  { label: 'Oversized',  value: 'oversized' as const },
  { label: 'Tailored',   value: 'tailored'  as const },
]

/* ── Step 4 · Body Context ────────────────────────────────────────── */

const HEIGHT_OPTIONS = [
  { label: 'Below Average', value: 'short'   as const },
  { label: 'Average',       value: 'average' as const },
  { label: 'Above Average', value: 'tall'    as const },
]

const WEIGHT_OPTIONS = [
  { label: 'Lean',     value: 'underweight' as const },
  { label: 'Balanced', value: 'balanced'    as const },
  { label: 'Solid',    value: 'heavy'       as const },
]

const BODY_SHAPES = [
  { label: 'Rectangle',         value: 'rectangle' },
  { label: 'Triangle',          value: 'triangle' },
  { label: 'Inverted Triangle', value: 'inverted_triangle' },
  { label: 'Oval',              value: 'oval' },
  { label: 'Trapezoid',         value: 'trapezoid' },
  { label: 'Hourglass',         value: 'hourglass' },
  { label: 'Pear',              value: 'pear' },
  { label: 'Apple',             value: 'apple' },
]

/* ── Step 5 · Skin Tone / Color ───────────────────────────────────── */

const SKIN_TONE_OPTIONS = [
  { label: 'Warm',    value: 'warm'    as const, desc: 'Golden, peachy, or olive undertone' },
  { label: 'Cool',    value: 'cool'    as const, desc: 'Pink, red, or blue undertone' },
  { label: 'Neutral', value: 'neutral' as const, desc: 'Mix of warm and cool, or not sure' },
]

const COLOR_COMFORT = [
  'Black','White / Ivory','Grey','Navy','Brown','Beige',
  'Olive','Pastel','Bold colors','Earth tones','Monochrome',
]

/* ── Step 6 · Lifestyle & Climate ─────────────────────────────────── */

const LIFESTYLE_OPTIONS = [
  { label: 'College',           value: 'student' },
  { label: 'Work',              value: 'corporate' },
  { label: 'Casual Daily',      value: 'traveler' },
  { label: 'Dates',             value: 'luxury' },
  { label: 'Travel',            value: 'traveler' },
  { label: 'Content Creation',  value: 'creator' },
  { label: 'Family Events',     value: 'corporate' },
  { label: 'Interviews',        value: 'corporate' },
  { label: 'Parties',           value: 'luxury' },
]

const CLIMATE_OPTIONS: { label: string; value: 'warm' | 'humid' | 'temperate' | 'cold' }[] = [
  { label: 'Warm',      value: 'warm' },
  { label: 'Humid',     value: 'humid' },
  { label: 'Temperate', value: 'temperate' },
  { label: 'Cold',      value: 'cold' },
]

/* ── Step 7 · Budget ──────────────────────────────────────────────── */

const BUDGET_OPTIONS = [
  { label: 'Use what I already own',               value: 'low'     as const, desc: 'Maximize your current wardrobe' },
  { label: 'Budget-friendly',                      value: 'low'     as const, desc: 'Smart picks, great value' },
  { label: 'Mid-range',                            value: 'medium'  as const, desc: 'Quality meets price balance' },
  { label: 'Premium pieces when worth it',         value: 'premium' as const, desc: 'Invest in key staples' },
  { label: 'Luxury inspiration, affordable execution', value: 'premium' as const, desc: 'Premium taste, smart spending' },
]

/* ── Step 8 · Personality / Confidence ────────────────────────────── */

const PERSONALITY_OPTIONS = [
  { label: 'Introvert', value: 'introvert' as const, desc: 'Understated presence' },
  { label: 'Ambivert',  value: 'ambivert'  as const, desc: 'Adapts to the room' },
  { label: 'Extrovert', value: 'extrovert' as const, desc: 'Comfortable standing out' },
]

/* ── Step 9 · Confidence Challenges ───────────────────────────────── */

const CONFIDENCE_CHALLENGES = [
  'I don\'t know what suits me',
  'I repeat the same clothes',
  'I buy clothes but don\'t wear them',
  'I feel underdressed',
  'I feel overdressed',
  'I want to look mature',
  'I want to look premium',
  'I feel insecure about body shape',
  'I don\'t know color matching',
  'I don\'t know how to layer',
]

/* ── Step 10 · Wardrobe ───────────────────────────────────────────── */

const WARDROBE_OPTIONS = [
  'I already have clothes to upload',
  'I want to use what I own better',
  'I need help finding wardrobe gaps',
  'I want outfit ideas before uploading',
  'I am not ready yet',
]

/* ── Identity Labels ──────────────────────────────────────────────── */

const IDENTITY_LABELS: Record<string, string> = {
  minimalist: 'CLEAN ESSENTIAL',
  luxury:     'QUIET LUXURY',
  streetwear: 'STREET MINIMAL',
  creative:   'CREATIVE EDGE',
  classic:    'MODERN CLASSIC',
}

/* ═══════════════════════════════════════════════════════════════════════
   COMPONENT
═══════════════════════════════════════════════════════════════════════ */

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [isPending, startTransition] = useTransition()
  const [serverError, setServerError] = useState<string | null>(null)
  const [validationError, setValidationError] = useState<string | null>(null)

  /* ── Schema state (source of truth for submit) ──────────────────── */
  const [formState, setFormState] = useState({
    height:             'average',
    weight:             'balanced',
    body_shape:         'rectangle',
    skin_tone:          'neutral',
    lifestyle:          'corporate',
    budget:             'medium',
    personality:        'ambivert',
    confidence_level:   50,
    fashion_goals:      [] as string[],
    style_archetype:    'minimalist',
    fit_preference:     'regular',
    fashion_risk_score: 50,
    modesty_level:      3,
    climate_preference: [] as string[],
  })

  /* ── UI-only state (visual richness, not submitted) ─────────────── */
  const [directionLabel, setDirectionLabel] = useState('')
  const [budgetLabel, setBudgetLabel] = useState('')
  const [lifestyleLabel, setLifestyleLabel] = useState('')
  const [wardrobeReadiness, setWardrobeReadiness] = useState('')
  const [colorComfort, setColorComfort] = useState<string[]>([])

  /* ── Handlers ───────────────────────────────────────────────────── */
  const updateField = (name: string, value: string | number | string[]) => {
    setFormState(prev => ({ ...prev, [name]: value }))
    setServerError(null)
  }

  const toggleArrayField = (name: 'fashion_goals' | 'climate_preference', value: string) => {
    setFormState(prev => {
      const current = prev[name] as string[]
      const updated = current.includes(value)
        ? current.filter(item => item !== value)
        : [...current, value]
      return { ...prev, [name]: updated }
    })
    if (validationError) setValidationError(null)
    setServerError(null)
  }

  const toggleColor = (c: string) => {
    setColorComfort(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c])
  }

  const nextStep = () => {
    if (step === 1 && formState.fashion_goals.length === 0) {
      setValidationError('Select at least one style goal to continue.')
      return
    }
    if (step === 6 && formState.climate_preference.length === 0) {
      setValidationError('Select at least one climate to continue.')
      return
    }
    setValidationError(null)
    setStep(s => Math.min(s + 1, TOTAL_STEPS - 1))
  }

  const prevStep = () => {
    setValidationError(null)
    setStep(s => Math.max(s - 1, 0))
  }

  const goToStep = (target: number) => {
    if (target < step) { setValidationError(null); setStep(target) }
  }

  const router = useRouter()

  /* ── Submit (identical to existing flow) ─────────────────────────── */
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setServerError(null)

    if (formState.fashion_goals.length === 0) {
      setValidationError('Select at least one fashion goal.')
      setStep(1)
      return
    }
    if (formState.climate_preference.length === 0) {
      setValidationError('Select at least one climate condition.')
      setStep(6)
      return
    }

    setValidationError(null)

    const formData = new FormData()
    Object.entries(formState).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach(item => formData.append(key, item))
      } else {
        formData.append(key, String(value))
      }
    })

    startTransition(async () => {
      const result = await generateStyleDNA(formData)
      if (result?.error) {
        setServerError(result.error)
      } else {
        const supabase = createClient()
        await supabase.auth.refreshSession()
        router.refresh()
        router.push('/wardrobe')
      }
    })
  }

  /* ── Computed ────────────────────────────────────────────────────── */
  const progress = Math.round((step / (TOTAL_STEPS - 1)) * 100)
  const identityLabel = IDENTITY_LABELS[formState.style_archetype] || 'MODERN ESSENTIAL'
  const fitLabel  = FIT_OPTIONS.find(f => f.value === formState.fit_preference)?.label || 'Regular'
  const skinLabel = formState.skin_tone.charAt(0).toUpperCase() + formState.skin_tone.slice(1)

  const previewSignals = [
    { l: 'Style Direction', v: directionLabel || '—' },
    { l: 'Fit Comfort',     v: fitLabel },
    { l: 'Color Zone',      v: skinLabel },
    { l: 'Lifestyle',       v: lifestyleLabel || '—' },
    { l: 'Budget',          v: budgetLabel || '—' },
    { l: 'Confidence',      v: `${formState.confidence_level}%` },
    { l: 'Wardrobe',        v: wardrobeReadiness || 'Pending' },
  ]

  /* ═══════════════════════════════════════════════════════════════════
     SHARED STYLE HELPERS
  ═══════════════════════════════════════════════════════════════════ */

  const glassCard: React.CSSProperties = {
    background: `linear-gradient(145deg, ${T.glassFrom}, ${T.glassTo})`,
    border: `1px solid ${T.stroke}`,
    backdropFilter: 'blur(14px)',
    boxShadow: T.shadow,
  }

  const chip = (selected: boolean): React.CSSProperties => ({
    background: selected ? T.goldGlow : T.cardBg,
    border: `1px solid ${selected ? T.gold : T.stroke}`,
    color: selected ? T.pearl : T.muted,
    cursor: 'pointer',
    transition: 'all 180ms ease',
  })

  const serif: React.CSSProperties = { fontFamily: 'var(--font-cormorant), Georgia, serif' }

  /* ═══════════════════════════════════════════════════════════════════
     RENDER
  ═══════════════════════════════════════════════════════════════════ */
  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-[#CA8A04] selection:text-white" style={{ background: T.black, color: T.pearl }}>

      {/* ── Ambient glow ────────────────────────────────────────────── */}
      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div className="absolute rounded-full" style={{ top: '-12%', left: '-10%', width: '44rem', height: '44rem', background: 'radial-gradient(circle, rgba(202,138,4,0.14), transparent 65%)', filter: 'blur(120px)' }} />
        <div className="absolute rounded-full" style={{ bottom: '-12%', right: '-10%', width: '40rem', height: '40rem', background: 'radial-gradient(circle, rgba(250,204,21,0.07), transparent 65%)', filter: 'blur(120px)' }} />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>

        {/* ── Header ──────────────────────────────────────────────────── */}
        <header className="flex items-center justify-between px-5 md:px-10 py-5">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full" style={{ background: T.gold, boxShadow: '0 0 22px rgba(191,160,106,0.78)' }} />
            <span className="text-sm font-semibold tracking-[0.24em]">FITORA</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline text-[0.65rem] tracking-[0.16em] uppercase" style={{ color: T.faint }}>StyleDNA Synthesis</span>
            {step > 0 && <span className="text-xs font-mono" style={{ color: T.gold }}>{progress}%</span>}
          </div>
        </header>

        {/* ── Progress bar ────────────────────────────────────────────── */}
        {step > 0 && (
          <div className="px-5 md:px-10 mb-1">
            <div className="h-[2px] rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${T.gold}, #fcd34d)` }} animate={{ width: `${progress}%` }} transition={{ duration: 0.6, ease }} />
            </div>
          </div>
        )}

        {/* ── Main area ───────────────────────────────────────────────── */}
        <div className="max-w-[1320px] mx-auto px-4 md:px-8">
          {step === 0 ? (

            /* ═══════════════════════════════════════════════════════════
               STEP 0 — INTRO
            ═══════════════════════════════════════════════════════════ */
            <div className="flex items-center justify-center min-h-[calc(100vh-100px)]">
              <motion.div initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="w-full max-w-2xl text-center px-4">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] mb-8" style={{ color: T.muted }}>Private StyleDNA Synthesis</p>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.95] tracking-tight" style={serif}>
                  Build the intelligence layer
                  <br />
                  <span style={{ color: T.gold }}>behind your style.</span>
                </h1>

                <div className="mx-auto mt-8 h-px w-28" style={{ background: `linear-gradient(to right, transparent, ${T.gold}, transparent)` }} />

                <p className="mt-8 text-sm md:text-base leading-relaxed max-w-lg mx-auto" style={{ color: T.muted }}>
                  FITORA learns your taste, fit comfort, body context, lifestyle, budget, wardrobe goals, and confidence direction — then Aura uses that memory to guide what you wear.
                </p>

                <motion.button
                  type="button"
                  onClick={() => setStep(1)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-10 px-10 py-4 rounded-full text-[0.68rem] uppercase tracking-[0.18em] font-bold cursor-pointer"
                  style={{ background: `linear-gradient(100deg, #fcd34d, ${T.gold})`, color: T.black, boxShadow: T.goldShadow }}
                >
                  Begin StyleDNA
                </motion.button>

                <p className="mt-6 text-xs" style={{ color: T.faint }}>
                  Takes around 90 seconds. You can skip anything you are not sure about.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  {['Private by default', 'Not a public profile', 'Aura learns over time'].map(t => (
                    <span key={t} className="rounded-full px-4 py-2 text-[0.65rem] uppercase tracking-[0.14em]" style={{ border: `1px solid ${T.stroke}`, background: T.cardBg, color: T.faint }}>
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

          ) : (

            /* ═══════════════════════════════════════════════════════════
               STEPS 1 – 11 · Three-column layout
            ═══════════════════════════════════════════════════════════ */
            <div className="flex gap-6 xl:gap-8 min-h-[calc(100vh-110px)]">

              {/* ── Left: Signal rail (lg+) ────────────────────────────── */}
              <aside className="hidden lg:flex flex-col pt-6 pb-12 w-48 shrink-0">
                <p className="text-[9px] uppercase tracking-[0.18em] mb-4 px-3" style={{ color: T.faint }}>Signals</p>
                <nav className="space-y-0.5">
                  {SIGNALS.slice(1).map((sig, i) => {
                    const idx = i + 1
                    const done = step > idx, cur = step === idx
                    return (
                      <button key={sig.id} type="button" onClick={() => goToStep(idx)} disabled={idx > step}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-left transition-all"
                        style={{ background: cur ? T.goldGlow : 'transparent', opacity: idx > step ? 0.3 : 1, cursor: idx <= step ? 'pointer' : 'default' }}
                      >
                        <span className="shrink-0 h-[18px] w-[18px] rounded-full flex items-center justify-center text-[8px] font-mono leading-none"
                          style={{ border: `1px solid ${cur ? T.gold : done ? T.gold : 'rgba(255,255,255,0.12)'}`, background: done ? T.gold : 'transparent', color: done ? T.black : cur ? T.gold : T.faint }}
                        >{done ? '✓' : String(idx).padStart(2, '0')}</span>
                        <span className="text-[11px] tracking-wide" style={{ color: cur ? T.pearl : done ? T.muted : T.faint }}>{sig.label}</span>
                      </button>
                    )
                  })}
                </nav>
              </aside>

              {/* ── Center: Step content ────────────────────────────────── */}
              <main className="flex-1 min-w-0 pt-4 pb-10 flex flex-col">
                <form onSubmit={onSubmit} className="flex-1 flex flex-col">

                  {/* Mobile signal chip */}
                  <div className="lg:hidden mb-3 flex items-center gap-2">
                    <span className="text-[10px] tracking-[0.2em] uppercase font-mono" style={{ color: T.gold }}>Signal {String(Math.min(step, 10)).padStart(2, '0')}</span>
                    <span className="text-[10px]" style={{ color: T.faint }}>·</span>
                    <span className="text-[10px] tracking-wide uppercase" style={{ color: T.muted }}>{SIGNALS[step]?.label}</span>
                  </div>

                  {/* Step container */}
                  <div className="flex-1 relative">
                    <AnimatePresence mode="popLayout" initial={false}>

                      {/* ════════════ STEP 1 · STYLE GOAL ════════════ */}
                      {step === 1 && (
                        <motion.div key="s1" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>Signal 01 · Taste Signal</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>What do you want FITORA to help you with first?</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>This tells Aura what kind of transformation you are trying to build, not just what clothes you like.</p>

                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {STYLE_GOALS.map((goal, i) => {
                                const sel = formState.fashion_goals.includes(goal)
                                return (
                                  <motion.button key={goal} type="button" onClick={() => toggleArrayField('fashion_goals', goal)}
                                    initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.4, ease }}
                                    className="px-5 py-3.5 rounded-xl text-left text-sm cursor-pointer" style={chip(sel)}
                                  >{goal}</motion.button>
                                )
                              })}
                            </div>
                            <p className="mt-4 text-xs" style={{ color: T.faint }}>Choose 1–3. Aura can refine later.</p>
                          </div>
                        </motion.div>
                      )}

                      {/* ════════════ STEP 2 · STYLE DIRECTION ════════════ */}
                      {step === 2 && (
                        <motion.div key="s2" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>Signal 02 · Style Identity</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>Which style direction feels closest to you?</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>Choose what feels closest. Aura can refine later.</p>

                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {STYLE_DIRECTIONS.map((dir, i) => {
                                const sel = directionLabel === dir.label
                                return (
                                  <motion.button key={dir.label} type="button"
                                    onClick={() => { setDirectionLabel(dir.label); updateField('style_archetype', dir.value) }}
                                    initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.4, ease }}
                                    className="rounded-2xl p-5 text-left cursor-pointer transition-transform"
                                    style={{ ...chip(sel), transform: sel ? 'scale(1.015)' : 'scale(1)' }}
                                  >
                                    <p className="text-[8px] uppercase tracking-[0.2em]" style={{ color: T.faint }}>FITORA STYLE SIGNAL</p>
                                    <h3 className="mt-2 text-lg font-semibold tracking-tight" style={{ ...serif, color: sel ? T.pearl : T.bone }}>{dir.label}</h3>
                                    <p className="mt-1.5 text-[11px]" style={{ color: T.faint }}>{dir.kw.join(' · ')}</p>
                                    <p className="mt-1 text-[10px]" style={{ color: T.faint }}>Best for: {dir.ctx}</p>
                                  </motion.button>
                                )
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* ════════════ STEP 3 · FIT COMFORT ════════════ */}
                      {step === 3 && (
                        <motion.div key="s3" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>Signal 03 · Fit Signal</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>How do you like clothes to fit?</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>Fit comfort helps Aura recommend outfits that look good and feel wearable.</p>

                            <div className="mt-8 flex flex-wrap gap-3">
                              {FIT_OPTIONS.map((opt, i) => {
                                const sel = formState.fit_preference === opt.value
                                return (
                                  <motion.button key={opt.label} type="button" onClick={() => updateField('fit_preference', opt.value)}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.35, ease }}
                                    className="px-6 py-3.5 rounded-xl text-sm uppercase tracking-[0.1em] cursor-pointer"
                                    style={chip(sel)}
                                  >{opt.label}</motion.button>
                                )
                              })}
                            </div>

                            <button type="button" onClick={() => updateField('fit_preference', 'regular')}
                              className="mt-5 text-xs cursor-pointer" style={{ color: T.faint, textDecoration: 'none', borderBottom: `1px dotted ${T.faint}` }}
                            >Not sure — let Aura infer later</button>
                          </div>
                        </motion.div>
                      )}

                      {/* ════════════ STEP 4 · BODY CONTEXT ════════════ */}
                      {step === 4 && (
                        <motion.div key="s4" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>Signal 04 · Body Intelligence</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>Help Aura understand proportions, not judge your body.</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>This is used for outfit balance and silhouette guidance, not judgment.</p>

                            <div className="mt-8 space-y-7">
                              {/* Height */}
                              <div>
                                <label className="text-[10px] uppercase tracking-[0.18em] block mb-3" style={{ color: T.faint }}>Height</label>
                                <div className="flex flex-wrap gap-2">
                                  {HEIGHT_OPTIONS.map(o => (
                                    <button key={o.value} type="button" onClick={() => updateField('height', o.value)}
                                      className="px-5 py-3 rounded-xl text-sm cursor-pointer" style={chip(formState.height === o.value)}
                                    >{o.label}</button>
                                  ))}
                                </div>
                              </div>
                              {/* Weight */}
                              <div>
                                <label className="text-[10px] uppercase tracking-[0.18em] block mb-3" style={{ color: T.faint }}>Build</label>
                                <div className="flex flex-wrap gap-2">
                                  {WEIGHT_OPTIONS.map(o => (
                                    <button key={o.value} type="button" onClick={() => updateField('weight', o.value)}
                                      className="px-5 py-3 rounded-xl text-sm cursor-pointer" style={chip(formState.weight === o.value)}
                                    >{o.label}</button>
                                  ))}
                                </div>
                              </div>
                              {/* Body shape */}
                              <div>
                                <label className="text-[10px] uppercase tracking-[0.18em] block mb-3" style={{ color: T.faint }}>Body Shape</label>
                                <div className="flex flex-wrap gap-2">
                                  {BODY_SHAPES.map(o => (
                                    <button key={o.value} type="button" onClick={() => updateField('body_shape', o.value)}
                                      className="px-4 py-2.5 rounded-xl text-xs cursor-pointer" style={chip(formState.body_shape === o.value)}
                                    >{o.label}</button>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <p className="mt-6 text-xs" style={{ color: T.faint }}>Prefer not to say? Defaults are already set. Just continue.</p>
                          </div>
                        </motion.div>
                      )}

                      {/* ════════════ STEP 5 · COLOR COMFORT ════════════ */}
                      {step === 5 && (
                        <motion.div key="s5" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>Signal 05 · Color Signal</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>What is your skin tone direction?</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>Aura uses this to build color harmony, not to limit your style.</p>

                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                              {SKIN_TONE_OPTIONS.map((opt, i) => {
                                const sel = formState.skin_tone === opt.value
                                return (
                                  <motion.button key={opt.value} type="button" onClick={() => updateField('skin_tone', opt.value)}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06, duration: 0.4, ease }}
                                    className="rounded-2xl p-5 text-left cursor-pointer" style={chip(sel)}
                                  >
                                    <h3 className="text-lg font-semibold tracking-tight" style={{ ...serif, color: sel ? T.gold : T.bone }}>{opt.label}</h3>
                                    <p className="mt-2 text-xs leading-relaxed" style={{ color: T.faint }}>{opt.desc}</p>
                                  </motion.button>
                                )
                              })}
                            </div>

                            {/* Color comfort (UI-only) */}
                            <div className="mt-10">
                              <label className="text-[10px] uppercase tracking-[0.18em] block mb-3" style={{ color: T.faint }}>
                                Colors you feel most confident wearing
                                <span className="ml-2 text-[9px] normal-case tracking-normal" style={{ color: T.faint }}>· Optional · Aura will learn this over time</span>
                              </label>
                              <div className="flex flex-wrap gap-2">
                                {COLOR_COMFORT.map(c => (
                                  <button key={c} type="button" onClick={() => toggleColor(c)}
                                    className="px-4 py-2 rounded-lg text-xs cursor-pointer" style={chip(colorComfort.includes(c))}
                                  >{c}</button>
                                ))}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* ════════════ STEP 6 · LIFESTYLE & OCCASION ════════════ */}
                      {step === 6 && (
                        <motion.div key="s6" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>Signal 06 · Context Signal</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>Where do you mostly need outfits?</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>Occasion context helps Aura avoid outfits that look good but don't fit your real day.</p>

                            {/* Primary lifestyle */}
                            <div className="mt-8">
                              <label className="text-[10px] uppercase tracking-[0.18em] block mb-3" style={{ color: T.faint }}>Primary Context</label>
                              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                {LIFESTYLE_OPTIONS.map((opt, i) => {
                                  const sel = lifestyleLabel === opt.label
                                  return (
                                    <motion.button key={opt.label} type="button"
                                      onClick={() => { setLifestyleLabel(opt.label); updateField('lifestyle', opt.value) }}
                                      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03, duration: 0.35, ease }}
                                      className="px-4 py-3 rounded-xl text-sm text-left cursor-pointer" style={chip(sel)}
                                    >{opt.label}</motion.button>
                                  )
                                })}
                              </div>
                            </div>

                            {/* Climate */}
                            <div className="mt-8">
                              <label className="text-[10px] uppercase tracking-[0.18em] block mb-3" style={{ color: T.faint }}>Climate <span className="text-[9px] normal-case tracking-normal">· Select at least one</span></label>
                              <div className="flex flex-wrap gap-2">
                                {CLIMATE_OPTIONS.map(opt => {
                                  const sel = formState.climate_preference.includes(opt.value)
                                  return (
                                    <button key={opt.value} type="button" onClick={() => toggleArrayField('climate_preference', opt.value)}
                                      className="px-5 py-3 rounded-xl text-sm cursor-pointer" style={chip(sel)}
                                    >{opt.label}</button>
                                  )
                                })}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* ════════════ STEP 7 · BUDGET ════════════ */}
                      {step === 7 && (
                        <motion.div key="s7" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>Signal 07 · Budget Signal</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>How should FITORA think about your budget?</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>FITORA should help you look better without pushing unnecessary shopping.</p>

                            <div className="mt-8 space-y-3">
                              {BUDGET_OPTIONS.map((opt, i) => {
                                const sel = budgetLabel === opt.label
                                return (
                                  <motion.button key={opt.label} type="button"
                                    onClick={() => { setBudgetLabel(opt.label); updateField('budget', opt.value) }}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.4, ease }}
                                    className="w-full flex items-center justify-between rounded-xl px-6 py-4 text-left cursor-pointer"
                                    style={chip(sel)}
                                  >
                                    <span className="text-sm">{opt.label}</span>
                                    <span className="text-[10px] hidden sm:inline" style={{ color: T.faint }}>{opt.desc}</span>
                                  </motion.button>
                                )
                              })}
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* ════════════ STEP 8 · CONFIDENCE PROFILE ════════════ */}
                      {step === 8 && (
                        <motion.div key="s8" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>Signal 08 · Confidence Signal</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>Your confidence and identity profile.</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>Aura learns what feels wearable, not just what looks good.</p>

                            <div className="mt-8 space-y-8">
                              {/* Personality */}
                              <div>
                                <label className="text-[10px] uppercase tracking-[0.18em] block mb-3" style={{ color: T.faint }}>Social Energy</label>
                                <div className="flex flex-wrap gap-3">
                                  {PERSONALITY_OPTIONS.map(opt => {
                                    const sel = formState.personality === opt.value
                                    return (
                                      <button key={opt.value} type="button" onClick={() => updateField('personality', opt.value)}
                                        className="flex-1 min-w-[120px] rounded-xl px-4 py-3.5 text-center cursor-pointer" style={chip(sel)}
                                      >
                                        <span className="text-sm block">{opt.label}</span>
                                        <span className="text-[10px] block mt-1" style={{ color: T.faint }}>{opt.desc}</span>
                                      </button>
                                    )
                                  })}
                                </div>
                              </div>

                              {/* Confidence level */}
                              <div>
                                <label className="text-[10px] uppercase tracking-[0.18em] flex justify-between mb-3" style={{ color: T.faint }}>
                                  <span>Current Style Confidence</span>
                                  <span style={{ color: T.gold }}>{formState.confidence_level}</span>
                                </label>
                                <input type="range" min={0} max={100} value={formState.confidence_level}
                                  onChange={e => updateField('confidence_level', Number(e.target.value))}
                                  className="w-full h-1 rounded-full appearance-none accent-[#CA8A04] cursor-pointer" style={{ background: `linear-gradient(to right, ${T.gold} ${formState.confidence_level}%, rgba(255,255,255,0.06) ${formState.confidence_level}%)` }}
                                />
                                <div className="flex justify-between text-[9px] uppercase tracking-widest mt-2" style={{ color: T.faint }}>
                                  <span>Beginner</span><span>Elite</span>
                                </div>
                              </div>

                              {/* Risk tolerance */}
                              <div>
                                <label className="text-[10px] uppercase tracking-[0.18em] flex justify-between mb-3" style={{ color: T.faint }}>
                                  <span>Fashion Risk Tolerance</span>
                                  <span style={{ color: T.gold }}>{formState.fashion_risk_score}</span>
                                </label>
                                <input type="range" min={0} max={100} value={formState.fashion_risk_score}
                                  onChange={e => updateField('fashion_risk_score', Number(e.target.value))}
                                  className="w-full h-1 rounded-full appearance-none accent-[#CA8A04] cursor-pointer" style={{ background: `linear-gradient(to right, ${T.gold} ${formState.fashion_risk_score}%, rgba(255,255,255,0.06) ${formState.fashion_risk_score}%)` }}
                                />
                                <div className="flex justify-between text-[9px] uppercase tracking-widest mt-2" style={{ color: T.faint }}>
                                  <span>Safe</span><span>Experimental</span>
                                </div>
                              </div>

                              {/* Modesty */}
                              <div>
                                <label className="text-[10px] uppercase tracking-[0.18em] flex justify-between mb-3" style={{ color: T.faint }}>
                                  <span>Modesty Preference</span>
                                  <span style={{ color: T.gold }}>{formState.modesty_level}</span>
                                </label>
                                <input type="range" min={1} max={5} value={formState.modesty_level}
                                  onChange={e => updateField('modesty_level', Number(e.target.value))}
                                  className="w-full h-1 rounded-full appearance-none accent-[#CA8A04] cursor-pointer" style={{ background: `linear-gradient(to right, ${T.gold} ${((formState.modesty_level - 1) / 4) * 100}%, rgba(255,255,255,0.06) ${((formState.modesty_level - 1) / 4) * 100}%)` }}
                                />
                                <div className="flex justify-between text-[9px] uppercase tracking-widest mt-2" style={{ color: T.faint }}>
                                  <span>Expressive</span><span>High Modesty</span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* ════════════ STEP 9 · CONFIDENCE CHALLENGE ════════════ */}
                      {step === 9 && (
                        <motion.div key="s9" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>Signal 09 · Confidence Direction</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>What makes dressing difficult for you?</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>This helps Aura guide confidence, not just aesthetics.</p>

                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
                              {CONFIDENCE_CHALLENGES.map((ch, i) => {
                                const sel = formState.fashion_goals.includes(ch)
                                return (
                                  <motion.button key={ch} type="button" onClick={() => toggleArrayField('fashion_goals', ch)}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03, duration: 0.35, ease }}
                                    className="px-5 py-3.5 rounded-xl text-sm text-left cursor-pointer" style={chip(sel)}
                                  >{ch}</motion.button>
                                )
                              })}
                            </div>

                            <button type="button" onClick={nextStep}
                              className="mt-5 text-xs cursor-pointer" style={{ color: T.faint, borderBottom: `1px dotted ${T.faint}` }}
                            >Skip for now</button>
                          </div>
                        </motion.div>
                      )}

                      {/* ════════════ STEP 10 · WARDROBE READINESS ════════════ */}
                      {step === 10 && (
                        <motion.div key="s10" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>Signal 10 · Wardrobe Memory</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>How should Aura start with your wardrobe?</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>The strongest recommendations come from your real wardrobe, but you can start without uploading everything.</p>

                            <div className="mt-8 space-y-3">
                              {WARDROBE_OPTIONS.map((opt, i) => {
                                const sel = wardrobeReadiness === opt
                                return (
                                  <motion.button key={opt} type="button" onClick={() => setWardrobeReadiness(opt)}
                                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.4, ease }}
                                    className="w-full rounded-xl px-6 py-4 text-sm text-left cursor-pointer" style={chip(sel)}
                                  >{opt}</motion.button>
                                )
                              })}
                            </div>

                            {/* Wardrobe memory preview */}
                            <div className="mt-8 rounded-xl px-5 py-4" style={{ background: T.cardBg, border: `1px solid ${T.stroke}` }}>
                              <p className="text-[9px] uppercase tracking-[0.18em]" style={{ color: T.faint }}>Wardrobe Memory</p>
                              <p className="text-sm mt-1" style={{ color: wardrobeReadiness ? T.pearl : T.faint }}>{wardrobeReadiness || 'Pending'}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {/* ════════════ STEP 11 · REVIEW & SYNTHESIS ════════════ */}
                      {step === 11 && (
                        <motion.div key="s11" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.5, ease }}>
                          <div className="rounded-2xl p-6 md:p-10" style={glassCard}>
                            <p className="text-[10px] uppercase tracking-[0.18em] mb-2" style={{ color: T.gold }}>StyleDNA Synthesis</p>
                            <h2 className="text-2xl md:text-3xl font-medium tracking-tight leading-tight" style={serif}>Your StyleDNA signals are ready.</h2>
                            <p className="mt-3 text-sm leading-relaxed" style={{ color: T.faint }}>Review the signals Aura will use to start understanding your style.</p>

                            {/* ── Editorial Identity Card ──────────────────────────── */}
                            <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15, duration: 0.55, ease }}
                              className="mt-8 rounded-2xl p-6 md:p-8 relative overflow-hidden"
                              style={{ background: `linear-gradient(135deg, rgba(202,138,4,0.08), rgba(250,250,249,0.03))`, border: `1px solid ${T.goldBorder}` }}
                            >
                              <div className="absolute top-0 left-8 right-8 h-px" style={{ background: `linear-gradient(to right, transparent, ${T.gold}, transparent)` }} />

                              <p className="text-[9px] uppercase tracking-[0.2em]" style={{ color: T.gold }}>FITORA Identity Card</p>
                              <h3 className="mt-4 text-3xl md:text-4xl font-semibold tracking-tight" style={{ ...serif, color: T.pearl }}>{identityLabel}</h3>

                              <div className="mt-2 h-px w-16" style={{ background: T.gold }} />

                              <p className="mt-3 text-xs uppercase tracking-[0.12em]" style={{ color: T.muted }}>
                                {directionLabel || 'Modern Essential'} · {fitLabel} Fit · {skinLabel} Palette
                              </p>
                              <p className="mt-1.5 text-[9px] uppercase tracking-[0.16em]" style={{ color: T.faint }}>StyleDNA · 2026</p>
                            </motion.div>

                            {/* ── Signal Summary Grid ──────────────────────────────── */}
                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {[
                                { label: 'Style Goals', value: formState.fashion_goals.slice(0, 3).join(', ') || '—', step: 1 },
                                { label: 'Style Direction', value: directionLabel || '—', step: 2 },
                                { label: 'Fit Comfort', value: fitLabel, step: 3 },
                                { label: 'Height · Build · Shape', value: `${formState.height} · ${formState.weight} · ${formState.body_shape}`, step: 4 },
                                { label: 'Color Zone', value: skinLabel, step: 5 },
                                { label: 'Lifestyle', value: lifestyleLabel || '—', step: 6 },
                                { label: 'Climate', value: formState.climate_preference.join(', ') || '—', step: 6 },
                                { label: 'Budget', value: budgetLabel || '—', step: 7 },
                                { label: 'Confidence', value: `${formState.confidence_level} / 100`, step: 8 },
                                { label: 'Risk Tolerance', value: `${formState.fashion_risk_score} / 100`, step: 8 },
                                { label: 'Modesty', value: `${formState.modesty_level} / 5`, step: 8 },
                                { label: 'Wardrobe', value: wardrobeReadiness || 'Pending', step: 10 },
                              ].map((item, i) => (
                                <motion.button key={item.label} type="button" onClick={() => goToStep(item.step)}
                                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.04, duration: 0.4, ease }}
                                  className="rounded-xl px-5 py-3.5 text-left cursor-pointer transition-all hover:opacity-80"
                                  style={{ background: T.cardBg, border: `1px solid ${T.stroke}` }}
                                >
                                  <p className="text-[9px] uppercase tracking-[0.16em]" style={{ color: T.faint }}>{item.label}</p>
                                  <p className="text-sm mt-1 truncate" style={{ color: T.pearl }}>{item.value}</p>
                                </motion.button>
                              ))}
                            </div>

                            {/* Aura readiness */}
                            <div className="mt-8 rounded-xl px-5 py-4" style={{ background: T.cardBg, border: `1px solid ${T.stroke}` }}>
                              <div className="flex items-center justify-between mb-2">
                                <p className="text-[9px] uppercase tracking-[0.16em]" style={{ color: T.faint }}>Aura Readiness</p>
                                <span className="text-xs font-mono" style={{ color: T.gold }}>100%</span>
                              </div>
                              <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                                <motion.div className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${T.gold}, #fcd34d)` }}
                                  initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 1.2, ease }}
                                />
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )}

                    </AnimatePresence>
                  </div>

                  {/* ── Error display ──────────────────────────────────── */}
                  {(validationError || serverError) && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      className="mt-4 px-5 py-3 rounded-xl text-xs text-center"
                      style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', color: '#f87171' }}
                    >{validationError || serverError}</motion.div>
                  )}

                  {/* ── Navigation ─────────────────────────────────────── */}
                  <div className="mt-6 flex justify-between items-center pt-6" style={{ borderTop: `1px solid ${T.stroke}` }}>
                    <button type="button" onClick={prevStep} disabled={isPending}
                      className="text-[10px] uppercase tracking-[0.2em] font-mono transition-colors cursor-pointer disabled:opacity-30"
                      style={{ color: step <= 1 ? 'transparent' : T.faint, pointerEvents: step <= 1 ? 'none' : 'auto' }}
                    >{step === 11 ? '← Edit signals' : '← Back'}</button>

                    {step < TOTAL_STEPS - 1 ? (
                      <motion.button type="button" onClick={nextStep} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                        className="px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.18em] font-bold cursor-pointer"
                        style={{ background: `linear-gradient(100deg, #fcd34d, ${T.gold})`, color: T.black, boxShadow: T.goldShadow }}
                      >Continue</motion.button>
                    ) : (
                      <motion.button type="submit" disabled={isPending} whileHover={isPending ? {} : { scale: 1.02 }} whileTap={isPending ? {} : { scale: 0.98 }}
                        className="px-8 py-3 rounded-full text-[10px] uppercase tracking-[0.18em] font-bold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{ background: `linear-gradient(100deg, #fcd34d, ${T.gold})`, color: T.black, boxShadow: T.goldShadow }}
                      >{isPending ? 'Synthesizing…' : 'Synthesize StyleDNA'}</motion.button>
                    )}
                  </div>
                </form>

                {/* ── Mobile preview (below form on small screens) ──── */}
                {step < TOTAL_STEPS - 1 && (
                  <div className="xl:hidden mt-6 rounded-2xl p-5" style={{ background: T.cardBg, border: `1px solid ${T.stroke}` }}>
                    <p className="text-[10px] uppercase tracking-[0.18em] mb-4" style={{ color: T.gold }}>StyleDNA Preview</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {previewSignals.map(s => (
                        <div key={s.l}>
                          <p className="text-[8px] uppercase tracking-[0.16em]" style={{ color: T.faint }}>{s.l}</p>
                          <p className="text-xs mt-0.5 truncate" style={{ color: s.v === '—' || s.v === 'Pending' ? T.faint : T.pearl }}>{s.v}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center gap-3">
                      <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <motion.div className="h-full rounded-full" style={{ background: T.gold }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5, ease }} />
                      </div>
                      <span className="text-[10px] font-mono" style={{ color: T.gold }}>{progress}%</span>
                    </div>
                  </div>
                )}
              </main>

              {/* ── Right: Live preview (xl+) ──────────────────────────── */}
              {step < TOTAL_STEPS - 1 && (
                <aside className="hidden xl:block w-72 shrink-0 pt-6 pb-12">
                  <div className="sticky top-20 rounded-2xl p-6" style={{ background: `linear-gradient(145deg, ${T.glassFrom}, ${T.glassTo})`, border: `1px solid ${T.stroke}`, backdropFilter: 'blur(14px)' }}>
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[10px] uppercase tracking-[0.18em]" style={{ color: T.gold }}>StyleDNA Preview</p>
                      <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: T.gold }} />
                    </div>
                    <p className="text-[9px] uppercase tracking-[0.14em] mb-6" style={{ color: T.faint }}>Live</p>

                    <div className="space-y-4">
                      {previewSignals.map(s => (
                        <div key={s.l}>
                          <p className="text-[8px] uppercase tracking-[0.16em] mb-0.5" style={{ color: T.faint }}>{s.l}</p>
                          <p className="text-sm" style={{ color: s.v === '—' || s.v === 'Pending' ? T.faint : T.pearl }}>{s.v}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-4" style={{ borderTop: `1px solid ${T.stroke}` }}>
                      <p className="text-[8px] uppercase tracking-[0.16em] mb-2" style={{ color: T.faint }}>Aura Readiness</p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                          <motion.div className="h-full rounded-full" style={{ background: T.gold }} animate={{ width: `${progress}%` }} transition={{ duration: 0.5, ease }} />
                        </div>
                        <span className="text-[10px] font-mono" style={{ color: T.gold }}>{progress}%</span>
                      </div>
                    </div>

                    {/* Identity label preview */}
                    <div className="mt-6 pt-4" style={{ borderTop: `1px solid ${T.stroke}` }}>
                      <p className="text-[8px] uppercase tracking-[0.16em] mb-2" style={{ color: T.faint }}>Identity</p>
                      <p className="text-sm font-semibold tracking-tight" style={{ ...serif, color: T.pearl }}>{identityLabel}</p>
                    </div>
                  </div>
                </aside>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
