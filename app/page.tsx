'use client'

import Link from "next/link"
import { motion } from "framer-motion"

const features = [
  {
    title: "Virtual Try-On",
    desc: "Preview looks instantly with a cinematic mirror-grade experience.",
  },
  {
    title: "Precision Size AI",
    desc: "Reduce returns with fit-aware guidance tuned to your profile.",
  },
  {
    title: "Smart Styling",
    desc: "Get high-confidence outfit suggestions for every occasion.",
  },
]

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden text-white">
      <div className="ambient-bg -z-10" />

      <nav className="sticky top-0 z-30 pt-4">
        <div className="section-shell h-20 flex items-center justify-between rounded-2xl border border-white/15 backdrop-blur-xl bg-black/35 px-6">
          <h1 className="text-lg sm:text-xl tracking-[0.22em] font-semibold">FITORA</h1>
          <div className="flex items-center gap-3 sm:gap-4 text-sm">
            <a className="ghost-button px-4 py-2" href="#features">
              Features
            </a>
            <Link className="glass-button px-4 py-2" href="/tryon">
              Try On
            </Link>
          </div>
        </div>
      </nav>

      <section className="section-shell pt-24 pb-18 text-center">
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow mb-6"
        >
          Premium AI Fashion Experience
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="display-title max-w-4xl mx-auto"
        >
          Try Before You Buy.
          <br />
          <span className="bg-gradient-to-r from-[#fde68a] via-[#fbbf24] to-[#ca8a04] text-transparent bg-clip-text">
            Tailored for luxury fashion.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-10 text-muted max-w-2xl mx-auto text-base sm:text-lg"
        >
          AI-powered virtual try-on, fit prediction, and style intelligence with a premium retail feel.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-12 flex flex-wrap gap-4 items-center justify-center"
        >
          <Link href="/tryon" className="glass-button px-8 py-3.5">
            Start Try-On
          </Link>
          <a href="#features" className="ghost-button px-8 py-3.5">
            Explore Features
          </a>
        </motion.div>
      </section>

      <section className="section-shell pb-24">
        <div className="glass-panel p-8 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {[
              ["99.2%", "fit confidence"],
              ["3.2x", "faster purchase decisions"],
              ["24/7", "smart styling support"],
            ].map(([value, label], i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.12 }}
                className="rounded-2xl border border-white/15 bg-white/5 p-6"
              >
                <p className="text-3xl sm:text-4xl font-semibold tracking-tight">{value}</p>
                <p className="text-muted mt-2">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="section-shell pb-28">
        <p className="eyebrow mb-4">Designed for conversion</p>
        <h3 className="headline mb-10">High-touch UI with enterprise-grade trust signals.</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="glass-panel p-7 md:p-8"
            >
              <p className="eyebrow mb-3">0{i + 1}</p>
              <h4 className="text-xl font-semibold mb-3 tracking-tight">{item.title}</h4>
              <p className="text-muted leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="section-shell pb-20"
      >
        <div className="fine-divider pt-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between text-sm text-muted">
          <p>FITORA Studio Experience</p>
          <p>Crafted for premium digital fashion journeys</p>
        </div>
      </motion.div>
    </main>
  )
}
