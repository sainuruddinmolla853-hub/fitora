'use client'

import { useState, useTransition } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { generateStyleDNA } from './actions'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

const STEPS = [
  { id: 'physical', title: 'Physical Intelligence' },
  { id: 'lifestyle', title: 'Lifestyle & Economic' },
  { id: 'psychological', title: 'Psychological' },
  { id: 'styledna', title: 'Style DNA' }
]

export default function OnboardingPage() {
  const [step, setStep] = useState(0)
  const [isPending, startTransition] = useTransition()
  const [serverError, setServerError] = useState<string | null>(null)
  const [validationError, setValidationError] = useState<'fashion_goals' | 'climate_preference' | null>(null)

  // 1. Unified State Store: Source of truth for ALL fields
  const [formState, setFormState] = useState({
    height: 'average',
    weight: 'balanced',
    body_shape: 'rectangle',
    skin_tone: 'neutral',
    lifestyle: 'corporate',
    budget: 'medium',
    personality: 'ambivert',
    confidence_level: 50,
    fashion_goals: [] as string[],
    style_archetype: 'minimalist',
    fit_preference: 'regular',
    fashion_risk_score: 50,
    modesty_level: 3,
    climate_preference: [] as string[],
  })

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
    if (validationError === name) {
      setValidationError(null)
    }
    setServerError(null)
  }

  const nextStep = () => {
    if (step === 2 && formState.fashion_goals.length === 0) {
      setValidationError('fashion_goals')
      return
    }

    setValidationError(null)
    setStep((s) => Math.min(s + 1, STEPS.length - 1))
  }
  const prevStep = () => setStep((s) => Math.max(s - 1, 0))

  const router = useRouter()

  // 2. Client-side submit handler: Builds complete FormData from state
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setServerError(null)

    if (formState.fashion_goals.length === 0) {
      setValidationError('fashion_goals')
      setStep(2)
      return
    }

    if (formState.climate_preference.length === 0) {
      setValidationError('climate_preference')
      return
    }

    setValidationError(null)

    const formData = new FormData()
    
    // Explicitly append every field from state to ensure nothing is lost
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
        router.push('/wardrobe')
      }
    })
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAFAF9] dark:bg-[#0C0A09] p-4 text-[#1C1917] dark:text-[#FAFAF9] selection:bg-[#CA8A04] selection:text-white">
      
      {/* Ambient background glow */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-[#CA8A04]/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-[#44403C]/10 blur-[120px]" />
      </div>

      <div className="w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-12 flex justify-between items-center px-2">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex flex-col items-center gap-2">
              <div className={`h-1 w-12 md:w-24 rounded-full transition-all duration-500 ${i <= step ? 'bg-[#CA8A04]' : 'bg-stone-200 dark:bg-stone-800'}`} />
              <span className={`text-[10px] uppercase tracking-widest font-mono ${i === step ? 'text-[#CA8A04]' : 'text-stone-400'}`}>
                {s.id}
              </span>
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} className="relative bg-white dark:bg-[#1C1917]/50 backdrop-blur-3xl p-8 md:p-12 rounded-[2.5rem] border border-stone-200 dark:border-white/5 shadow-2xl shadow-stone-200/50 dark:shadow-none min-h-[550px] flex flex-col">
          
          <div className="relative flex-1">
            <AnimatePresence mode="popLayout" initial={false}>
              {/* Step 0: Physical Intelligence */}
              {step === 0 && (
                <motion.div
                  key="step-0"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="space-y-8"
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-serif font-medium tracking-tight">Physical Intelligence</h2>
                    <p className="text-stone-500 text-sm">Calibration of your visual geometry.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="height" className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Height</label>
                      <select 
                        id="height"
                        value={formState.height} 
                        onChange={(e) => updateField('height', e.target.value)}
                        className="w-full bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#CA8A04] transition-colors"
                      >
                        <option value="short">Short</option>
                        <option value="average">Average</option>
                        <option value="tall">Tall</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="weight" className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Weight</label>
                      <select 
                        id="weight"
                        value={formState.weight} 
                        onChange={(e) => updateField('weight', e.target.value)}
                        className="w-full bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#CA8A04] transition-colors"
                      >
                        <option value="underweight">Underweight</option>
                        <option value="balanced">Balanced</option>
                        <option value="heavy">Heavy</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="body_shape" className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Body Shape</label>
                      <select 
                        id="body_shape"
                        value={formState.body_shape} 
                        onChange={(e) => updateField('body_shape', e.target.value)}
                        className="w-full bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#CA8A04] transition-colors"
                      >
                        <option value="rectangle">Rectangle</option>
                        <option value="triangle">Triangle</option>
                        <option value="inverted_triangle">Inverted Triangle</option>
                        <option value="oval">Oval</option>
                        <option value="trapezoid">Trapezoid</option>
                        <option value="hourglass">Hourglass</option>
                        <option value="pear">Pear</option>
                        <option value="apple">Apple</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="skin_tone" className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Skin Tone</label>
                      <select 
                        id="skin_tone"
                        value={formState.skin_tone} 
                        onChange={(e) => updateField('skin_tone', e.target.value)}
                        className="w-full bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#CA8A04] transition-colors"
                      >
                        <option value="cool">Cool</option>
                        <option value="warm">Warm</option>
                        <option value="neutral">Neutral</option>
                      </select>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 1: Lifestyle & Economic */}
              {step === 1 && (
                <motion.div
                  key="step-1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="space-y-8"
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-serif font-medium tracking-tight">Lifestyle & Economic</h2>
                    <p className="text-stone-500 text-sm">Contextual mapping of your daily mission.</p>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="lifestyle" className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Primary Lifestyle</label>
                      <select 
                        id="lifestyle"
                        value={formState.lifestyle} 
                        onChange={(e) => updateField('lifestyle', e.target.value)}
                        className="w-full bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#CA8A04] transition-colors"
                      >
                        <option value="corporate">Corporate Elite</option>
                        <option value="entrepreneur">Entrepreneur</option>
                        <option value="creator">Creative / Creator</option>
                        <option value="student">Academic / Student</option>
                        <option value="traveler">Nomad / Traveler</option>
                        <option value="luxury">Luxury Lifestyle</option>
                      </select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Budget Strategy</label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {['low', 'medium', 'premium', 'luxury'].map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => updateField('budget', b)}
                            className={`p-4 text-center rounded-xl border transition-all ${formState.budget === b ? 'border-[#CA8A04] bg-[#CA8A04]/10' : 'bg-stone-50 dark:bg-white/5 border-stone-200 dark:border-white/10'}`}
                          >
                            <span className="text-xs capitalize">{b}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Psychological Profile */}
              {step === 2 && (
                <motion.div
                  key="step-2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="space-y-8"
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-serif font-medium tracking-tight">Psychological Profile</h2>
                    <p className="text-stone-500 text-sm">Deep aesthetic intent and confidence anchors.</p>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Social Personality</label>
                      <div className="flex gap-4">
                        {['introvert', 'ambivert', 'extrovert'].map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => updateField('personality', p)}
                            className={`flex-1 p-4 text-center rounded-xl border transition-all ${formState.personality === p ? 'border-[#CA8A04] bg-[#CA8A04]/10' : 'bg-stone-50 dark:bg-white/5 border-stone-200 dark:border-white/10'}`}
                          >
                            <span className="text-xs capitalize">{p}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label htmlFor="confidence_level" className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Current Style Confidence ({formState.confidence_level})</label>
                      <input 
                        id="confidence_level"
                        type="range" 
                        min="0" 
                        max="100" 
                        value={formState.confidence_level} 
                        onChange={(e) => updateField('confidence_level', Number(e.target.value))}
                        className="w-full accent-[#CA8A04] bg-stone-200 dark:bg-stone-800 h-1 rounded-full appearance-none" 
                      />
                      <div className="flex justify-between text-[10px] text-stone-400 uppercase tracking-widest">
                        <span>Beginner</span>
                        <span>Elite</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Primary Fashion Goals (Min. 1)</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          'Professional Image', 'Attract Attention', 'Personal Brand', 
                          'Look Taller', 'Build Confidence', 'Dating Confidence', 'Luxury Vibe'
                        ].map((goal) => (
                          <button
                            key={goal}
                            type="button"
                            onClick={() => toggleArrayField('fashion_goals', goal)}
                            className={`px-4 py-2 text-left text-xs rounded-lg border transition-all ${formState.fashion_goals.includes(goal) ? 'border-[#CA8A04] bg-[#CA8A04]/10' : 'bg-stone-50 dark:bg-white/5 border-stone-200 dark:border-white/10'}`}
                          >
                            {goal}
                          </button>
                        ))}
                      </div>
                      {validationError === 'fashion_goals' && (
                        <p className="text-xs text-red-500">Select at least one fashion goal.</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Final Alignment */}
              {step === 3 && (
                <motion.div
                  key="step-3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="space-y-8"
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-serif font-medium tracking-tight">Final Alignment</h2>
                    <p className="text-stone-500 text-sm">Determining your core Style Archetype.</p>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="style_archetype" className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Aesthetic Archetype</label>
                      <select 
                        id="style_archetype"
                        value={formState.style_archetype} 
                        onChange={(e) => updateField('style_archetype', e.target.value)}
                        className="w-full bg-stone-50 dark:bg-white/5 border border-stone-200 dark:border-white/10 rounded-xl px-4 py-3 outline-none focus:border-[#CA8A04] transition-colors"
                      >
                        <option value="minimalist">Modern Minimalist</option>
                        <option value="luxury">Quiet Luxury</option>
                        <option value="streetwear">Street Strategist</option>
                        <option value="creative">Creative Visionary</option>
                        <option value="classic">Romantic Classic</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Fit Preference</label>
                      <div className="grid grid-cols-3 gap-2">
                        {['slim', 'regular', 'tailored', 'relaxed', 'oversized'].map((fit) => (
                          <button
                            key={fit}
                            type="button"
                            onClick={() => updateField('fit_preference', fit)}
                            className={`p-3 text-center text-[10px] uppercase tracking-widest rounded-lg border transition-all ${formState.fit_preference === fit ? 'border-[#CA8A04] bg-[#CA8A04]/10' : 'bg-stone-50 dark:bg-white/5 border-stone-200 dark:border-white/10'}`}
                          >
                            {fit}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="fashion_risk_score" className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Risk Tolerance ({formState.fashion_risk_score})</label>
                      <input 
                        id="fashion_risk_score"
                        type="range" 
                        min="0" 
                        max="100" 
                        value={formState.fashion_risk_score} 
                        onChange={(e) => updateField('fashion_risk_score', Number(e.target.value))}
                        className="w-full accent-[#CA8A04] bg-stone-200 dark:bg-stone-800 h-1 rounded-full appearance-none" 
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="modesty_level" className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Modesty Preference ({formState.modesty_level})</label>
                      <input 
                        id="modesty_level"
                        type="range" 
                        min="1" 
                        max="5" 
                        value={formState.modesty_level} 
                        onChange={(e) => updateField('modesty_level', Number(e.target.value))}
                        className="w-full accent-[#CA8A04] bg-stone-200 dark:bg-stone-800 h-1 rounded-full appearance-none" 
                      />
                      <div className="flex justify-between text-[10px] text-stone-400 uppercase tracking-widest">
                        <span>Expressive</span>
                        <span>High Modesty</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-stone-400 font-mono">Environment (Min. 1)</label>
                      <div className="flex flex-wrap gap-4">
                        {['warm', 'humid', 'temperate', 'cold'].map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => toggleArrayField('climate_preference', c)}
                            className={`flex items-center gap-2 px-3 py-1 rounded-full border transition-all ${formState.climate_preference.includes(c) ? 'border-[#CA8A04] bg-[#CA8A04]/10 text-[#CA8A04]' : 'bg-stone-50 dark:bg-white/5 border-stone-200 dark:border-white/10 text-stone-400'}`}
                          >
                            <span className="text-[10px] uppercase tracking-widest font-mono">{c}</span>
                          </button>
                        ))}
                      </div>
                      {validationError === 'climate_preference' && (
                        <p className="text-xs text-red-500">Select at least one climate condition.</p>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {serverError && (
            <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs text-center animate-pulse">
              {serverError}
            </div>
          )}

          <div className="mt-12 flex justify-between items-center pt-8 border-t border-stone-100 dark:border-white/5">
            <button
              type="button"
              onClick={prevStep}
              disabled={isPending}
              className={`text-[10px] uppercase tracking-[0.2em] font-mono text-stone-400 hover:text-[#CA8A04] transition-colors ${step === 0 ? 'opacity-0 pointer-events-none' : ''} disabled:opacity-30`}
            >
              Previous
            </button>
            
            {step < STEPS.length - 1 ? (
              <button
                type="button"
                onClick={nextStep}
                className="px-8 py-3 bg-[#1C1917] dark:bg-[#FAFAF9] text-white dark:text-[#1C1917] rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:scale-105 transition-all shadow-lg"
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                disabled={isPending}
                className="px-8 py-3 bg-[#CA8A04] text-white rounded-full text-[10px] uppercase tracking-[0.2em] font-bold hover:scale-105 transition-all shadow-lg shadow-[#CA8A04]/20 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPending ? 'Synthesizing...' : 'Synthesize DNA'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}
