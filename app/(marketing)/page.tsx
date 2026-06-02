import Link from 'next/link'
import { Hero } from "@/components/marketing/Hero";
import { Features } from "@/components/marketing/Features";
import { PricingPreview } from "@/components/marketing/PricingPreview";
import { CTA } from "@/components/marketing/CTA";

export default function MarketingPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] flex flex-col selection:bg-[var(--accent)] selection:text-[#0C0A09]">
      {/* Marketing Navbar */}
      <header className="fixed top-0 inset-x-0 z-50 border-b border-[var(--stroke-soft)] bg-[rgba(12,10,9,0.7)] backdrop-blur-xl">
        <div className="section-shell h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
             <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-[var(--accent)] to-[#FACC15]" />
             <Link href="/" className="font-serif text-xl tracking-wide text-[var(--text-primary)]">Fitora</Link>
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[var(--text-muted)]">
            <Link href="/features" className="hover:text-[var(--text-primary)] transition-colors">Features</Link>
            <Link href="/about" className="hover:text-[var(--text-primary)] transition-colors">About</Link>
            <Link href="/pricing" className="hover:text-[var(--text-primary)] transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link href="/auth" className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--text-muted)] transition-colors">Log In</Link>
            <Link href="/auth" className="glass-button px-5 py-2 text-xs">Get Started</Link>
          </div>
        </div>
      </header>

      <Hero />
      <div id="features"><Features /></div>
      <div id="pricing"><PricingPreview /></div>
      <CTA />
      
      {/* Footer Placeholder */}
      <footer className="border-t border-[var(--stroke-soft)] py-12 text-center text-[var(--text-muted)]">
        <div className="section-shell flex flex-col md:flex-row items-center justify-between gap-4">
           <span className="font-serif text-lg text-[var(--text-primary)]">Fitora AI</span>
           <p className="text-sm">© 2026 Fitora Intelligence. All rights reserved.</p>
           <div className="flex items-center gap-4 text-sm">
              <a href="#" className="hover:text-[var(--text-primary)] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[var(--text-primary)] transition-colors">Terms</a>
           </div>
        </div>
      </footer>
    </main>
  );
}
