"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ScanFace, Sparkles, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16">
      {/* Ambient background glow */}
      <div className="ambient-glow" />

      <div className="section-shell relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start gap-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[var(--stroke-soft)] bg-[rgba(250,250,249,0.03)] backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[var(--accent)]" />
            <span className="text-xs font-medium uppercase tracking-widest text-[var(--text-muted)]">
              Fitora OS 1.0
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="display-title text-balance">
              Your Personal AI <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FACC15] to-[#CA8A04]">
                Fashion Intelligence
              </span>
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-lg leading-relaxed">
              Understand what actually looks good on you — not trends, not guesswork.
              An elite stylist that knows your body, your wardrobe, and your goals.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link href="/auth" className="glass-button px-8 py-4">
              Start Your Fashion DNA
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="#features" className="ghost-button px-8 py-4">
              See How It Works
            </Link>
          </div>

          <div className="pt-8 flex items-center gap-6 border-t border-[var(--stroke-soft)] w-full">
            <div>
              <p className="text-2xl font-serif text-[var(--text-primary)]">10,000+</p>
              <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Outfits Analyzed</p>
            </div>
            <div className="w-px h-8 bg-[var(--stroke-soft)]" />
            <div>
              <p className="text-2xl font-serif text-[var(--text-primary)]">92%</p>
              <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">Styling Accuracy</p>
            </div>
          </div>
        </motion.div>

        {/* Visual Content - Floating Phone Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden lg:flex justify-center items-center"
        >
          {/* Decorative Phone Outline */}
          <div className="relative w-[320px] h-[650px] rounded-[3rem] border border-[var(--stroke-soft)] bg-black/40 backdrop-blur-2xl shadow-2xl overflow-hidden flex items-center justify-center">
            {/* Fake Screen UI */}
            <div className="absolute inset-2 rounded-[2.5rem] bg-[#1C1917] overflow-hidden flex flex-col relative">
               {/* Image Placeholder */}
               <div className="flex-1 bg-neutral-800 relative overflow-hidden">
                 <img 
                   src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
                   alt="Fashion Analysis" 
                   className="object-cover w-full h-full opacity-80 mix-blend-luminosity"
                 />
                 
                 {/* Scanning Overlay Animation */}
                 <motion.div 
                   animate={{ y: ["0%", "100%", "0%"] }}
                   transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                   className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#CA8A04] to-transparent shadow-[0_0_15px_#CA8A04]"
                 />
               </div>
               
               {/* Fake Analysis Result Card */}
               <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#CA8A04]/20 flex items-center justify-center">
                      <span className="text-[#FACC15] font-serif font-bold">92</span>
                    </div>
                    <div>
                      <p className="text-sm font-medium">Fit Harmony</p>
                      <p className="text-xs text-neutral-400">Excellent proportions</p>
                    </div>
                  </div>
                  <div className="h-1.5 w-full bg-neutral-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#CA8A04] to-[#FACC15] w-[92%]" />
                  </div>
               </div>
            </div>
          </div>
          
          {/* Floating UI elements behind/around the phone */}
          <motion.div 
             animate={{ y: [-10, 10, -10] }}
             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -right-12 top-20 glass-panel p-4 flex items-center gap-3"
          >
             <ScanFace className="w-5 h-5 text-[#CA8A04]" />
             <div>
               <p className="text-xs font-medium">Vibe Analysis</p>
               <p className="text-[10px] text-neutral-400">Minimalist • Clean Boy</p>
             </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
