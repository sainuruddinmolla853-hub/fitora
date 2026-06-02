import { generateStyleDNA } from './actions'

/**
 * Onboarding View: The Genesis of StyleDNA
 * 
 * CTO NOTE: This UI is currently a functional placeholder to unblock data flow. 
 * For Series A, this MUST become a highly interactive, Framer-Motion driven,
 * visual-first experience (e.g., swiping on images instead of reading text dropdowns).
 */
export default function OnboardingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 dark:bg-stone-950 p-4">
      <div className="w-full max-w-2xl space-y-8 bg-white dark:bg-stone-900 p-10 rounded-3xl shadow-sm border border-stone-200 dark:border-stone-800">
        
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 font-serif">
            Discover Your StyleDNA
          </h1>
          <p className="text-lg text-stone-600 dark:text-stone-400">
            AURA needs a baseline to understand your aesthetic. Let's calibrate your intelligence engine.
          </p>
        </div>

        <form action={generateStyleDNA} className="mt-8 space-y-8">
          
          <div className="space-y-6">
            {/* Archetype */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-900 dark:text-stone-100">
                1. What is your dominant Style Archetype?
              </label>
              <select 
                name="style_archetype" 
                required
                className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent px-4 py-3 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-stone-900"
              >
                <option value="" disabled selected>Select an archetype...</option>
                <option value="minimalist">Minimalist (Clean lines, neutral colors)</option>
                <option value="edgy">Edgy (Bold, unconventional, dark tones)</option>
                <option value="classic">Classic (Timeless, tailored, elegant)</option>
                <option value="streetwear">Streetwear (Urban, comfortable, hype-driven)</option>
                <option value="bohemian">Bohemian (Flowy, earthy, layered)</option>
                <option value="preppy">Preppy (Polished, traditional, structured)</option>
              </select>
            </div>

            {/* Fit Preference */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-900 dark:text-stone-100">
                2. How do you prefer your clothes to fit?
              </label>
              <select 
                name="fit_preference" 
                required
                className="w-full rounded-xl border border-stone-300 dark:border-stone-700 bg-transparent px-4 py-3 text-stone-900 dark:text-stone-100 focus:ring-2 focus:ring-stone-900"
              >
                <option value="" disabled selected>Select a fit...</option>
                <option value="slim">Slim (Form-fitting)</option>
                <option value="tailored">Tailored (Structured but comfortable)</option>
                <option value="regular">Regular (Standard fit)</option>
                <option value="relaxed">Relaxed (Loose and easy)</option>
                <option value="oversized">Oversized (Baggy and exaggerated)</option>
              </select>
            </div>

            {/* Fashion Risk Score */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-900 dark:text-stone-100">
                3. Fashion Risk Tolerance (0 = Safe, 100 = Avant-Garde)
              </label>
              <input 
                type="range" 
                name="fashion_risk_score" 
                min="0" max="100" defaultValue="50"
                className="w-full accent-stone-900 dark:accent-stone-100" 
              />
              <div className="flex justify-between text-xs text-stone-500">
                <span>Play it safe</span>
                <span>Push boundaries</span>
              </div>
            </div>

            {/* Climate Preference */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-stone-900 dark:text-stone-100">
                4. Primary Climate
              </label>
              <div className="flex gap-4 flex-wrap">
                {['warm', 'humid', 'temperate', 'cold'].map((climate) => (
                  <label key={climate} className="flex items-center space-x-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      name="climate_preference" 
                      value={climate}
                      className="rounded text-stone-900 focus:ring-stone-900"
                    />
                    <span className="text-sm text-stone-700 dark:text-stone-300 capitalize">{climate}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-stone-900 dark:bg-stone-100 py-4 px-4 text-base font-bold text-white dark:text-stone-900 hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors shadow-md"
          >
            Generate My StyleDNA
          </button>
        </form>

      </div>
    </div>
  )
}
