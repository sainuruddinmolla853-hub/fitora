"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(202,138,4,0.15),transparent_60%)]" />
      
      <div className="section-shell relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[3rem] border border-[var(--stroke-soft)] bg-[#111110]/80 backdrop-blur-3xl p-12 md:p-20 text-center overflow-hidden relative shadow-[0_30px_100px_rgba(0,0,0,0.6)]"
        >
          <h2 className="display-title mb-8 relative z-10 text-balance">
            Dress like the version of yourself you&apos;re becoming.
          </h2>
          
          <p className="text-[var(--text-muted)] max-w-xl mx-auto text-lg mb-12 relative z-10 leading-relaxed">
            Join the global elite who rely on Fitora AI to navigate their wardrobe, optimize their purchases, and build unshakable confidence.
          </p>
          
          <div className="flex justify-center relative z-10">
            <a href="/auth" className="glass-button px-10 py-5 text-sm w-full sm:w-auto">
              Start Your Fashion DNA
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
