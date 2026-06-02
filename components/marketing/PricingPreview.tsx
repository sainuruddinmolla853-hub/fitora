"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Fitora Basic",
    price: "Free",
    description: "Essential intelligence to stop making bad fashion decisions.",
    features: [
      "3 Outfit Scans per month",
      "Basic Fit & Color Feedback",
      "Up to 20 Wardrobe Items",
      "Standard AI Response Time"
    ],
    buttonText: "Start Free",
    isPremium: false,
  },
  {
    name: "Fitora Pro",
    price: "$19",
    period: "/month",
    description: "The ultimate Fashion Intelligence OS for those who dress to win.",
    features: [
      "Unlimited Outfit Scans",
      "Advanced Proportion Analytics",
      "Unlimited Digital Wardrobe",
      "Personal AI Stylist Chat",
      "Smart Shopping Assistant"
    ],
    buttonText: "Upgrade to Pro",
    isPremium: true,
  }
];

export function PricingPreview() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="section-shell">
        <div className="text-center mb-20 relative z-10">
          <h2 className="headline mb-6">Invest in your appearance.</h2>
          <p className="text-[var(--text-muted)] max-w-2xl mx-auto text-lg">
            A single bad clothing purchase costs more than a year of Fitora.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto relative z-10">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`relative rounded-[2.5rem] p-10 flex flex-col h-full ${
                plan.isPremium 
                  ? "bg-[#111110] border border-[rgba(202,138,4,0.3)] shadow-[0_20px_60px_-15px_rgba(202,138,4,0.2)]" 
                  : "glass-panel"
              }`}
            >
              {plan.isPremium && (
                <div className="absolute top-0 inset-x-0 flex justify-center -translate-y-1/2">
                  <span className="bg-gradient-to-r from-[var(--accent)] to-[#FACC15] text-[#0C0A09] text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-serif text-[var(--text-primary)] mb-2">{plan.name}</h3>
                <p className="text-[var(--text-muted)] text-sm mb-6">{plan.description}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-5xl font-serif text-[var(--text-primary)] tracking-tight">{plan.price}</span>
                  {plan.period && <span className="text-[var(--text-muted)]">{plan.period}</span>}
                </div>
              </div>

              <div className="flex-1 space-y-4 mb-10">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 ${plan.isPremium ? "text-[var(--accent)]" : "text-[var(--text-muted)]"}`} />
                    <span className="text-sm text-[var(--text-primary)]">{feature}</span>
                  </div>
                ))}
              </div>

              <Link
                href={plan.isPremium ? "/pricing" : "/auth"}
                className={`block w-full py-4 rounded-full font-medium tracking-wide text-center transition-all ${
                  plan.isPremium
                    ? "bg-gradient-to-r from-[var(--accent)] to-[#FACC15] text-[#0C0A09] hover:shadow-[0_8px_25px_rgba(202,138,4,0.4)] hover:-translate-y-0.5"
                    : "bg-[rgba(250,250,249,0.05)] border border-[rgba(250,250,249,0.1)] text-[var(--text-primary)] hover:bg-[rgba(250,250,249,0.1)]"
                }`}
              >
                {plan.buttonText}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
