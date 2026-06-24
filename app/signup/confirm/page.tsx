```tsx
import Link from 'next/link'

export default function SignupConfirmPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[var(--fitora-black)] px-4 py-12 text-[var(--fitora-pearl)]">
      <div className="ambient-bg -z-10" />
      <div className="luxury-noise" />

      <section className="relative z-10 w-full max-w-md">
        <div className="glass-panel p-8 text-center sm:p-10">
          <div className="relative z-10">
            <Link href="/" className="mx-auto inline-flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[var(--fitora-aged-gold)] shadow-[0_0_22px_rgba(191,160,106,0.78)]" />
              <span className="text-sm font-semibold tracking-[0.24em] text-[var(--fitora-pearl)]">
                FITORA
              </span>
            </Link>

            <div className="mx-auto mt-8 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--stroke-gold)] bg-[rgba(191,160,106,0.08)] text-[var(--fitora-champagne)] shadow-[0_0_70px_rgba(191,160,106,0.14)]">
              <span className="text-2xl">✦</span>
            </div>

            <p className="eyebrow mt-8">Verify your access</p>

            <h1 className="editorial-title mt-4 text-4xl font-medium leading-[0.95] tracking-[-0.04em] text-[var(--fitora-pearl)] sm:text-5xl">
              Check your
              <br />
              <span className="champagne-text">email inbox.</span>
            </h1>

            <p className="mt-6 text-sm leading-relaxed text-[var(--text-soft)]">
              We sent a confirmation link to your email. Open it to verify your account,
              then return to FITORA and continue building your StyleDNA.
            </p>

            <div className="mt-6 rounded-[1.2rem] border border-white/10 bg-white/[0.035] p-4 text-left">
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--fitora-champagne)]">
                Next step
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                After confirmation, log in and complete onboarding so Aura can begin
                learning your fashion context.
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <Link href="/login" className="glass-button px-6 py-3">
                Back to login
              </Link>

              <Link href="/" className="ghost-button px-6 py-3">
                Return home
              </Link>
            </div>

            <p className="mt-6 text-xs leading-relaxed text-[var(--text-muted)]">
              Did not receive it? Check spam, or sign up again with the same email to
              resend the confirmation link.
            </p>
          </div>
        </div>

        <p className="mt-6 text-center text-[0.65rem] uppercase tracking-[0.2em] text-[var(--text-faint)]">
          Private · StyleDNA · Aura Guidance
        </p>
      </section>
    </main>
  )
}
```
