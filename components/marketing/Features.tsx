"use client";

import { motion } from "framer-motion";
import { Camera, Layers, MessageSquare, ShoppingBag } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "AI Outfit Analyzer",
    description: "Upload your outfit and get an instant, brutal, but highly constructive breakdown of fit, color, and vibe.",
  },
  {
    icon: Layers,
    title: "Digital Wardrobe",
    description: "Your entire closet in your pocket. We remember what you own to build perfect combinations every morning.",
  },
  {
    icon: MessageSquare,
    title: "Personal Stylist",
    description: "Ask \"What should I wear for a dinner date?\" and get 3 personalized looks curated from your own clothes.",
  },
  {
    icon: ShoppingBag,
    title: "Smart Shopping",
    description: "Stop buying clothes you'll return. We'll tell you if an item actually matches your Fashion DNA before you buy.",
  },
];

export function Features() {
  return (
    <section className="py-24 relative">
      <div className="section-shell">
        <div className="text-center mb-20">
          <h2 className="headline mb-6 text-balance">
            The end of <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-400 to-neutral-100">fashion frustration.</span>
          </h2>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-lg">
            Stop buying wrong sizes, mismatched colors, and clothes you only wear once.
            Fitora builds your perfect wardrobe mathematically.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-panel p-8 group hover:bg-[rgba(250,250,249,0.06)] transition-colors duration-500"
            >
              <div className="w-12 h-12 rounded-2xl bg-[rgba(202,138,4,0.1)] border border-[rgba(202,138,4,0.2)] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <feature.icon className="w-5 h-5 text-[var(--accent)]" />
              </div>
              <h3 className="text-xl font-medium mb-3 text-[var(--text-primary)]">{feature.title}</h3>
              <p className="text-[var(--text-muted)] text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
