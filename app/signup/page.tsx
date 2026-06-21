import Link from 'next/link'
import { signup } from '../auth/actions'

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error: errorCode } = await searchParams
  const errorMessage = errorCode ?? null

  return (
    <>
      {/* Scoped styles for premium auth entry — CSS-only interactions */}
      <style>{`
        .fitora-entry-bg {
          background: #0D0E11;
        }
        .fitora-glass-card {
          background: linear-gradient(145deg, rgba(244,239,230,0.06), rgba(244,239,230,0.015));
          border: 1px solid rgba(191,160,106,0.12);
          border-radius: 1.25rem;
          box-shadow: 0 20px 50px rgba(0,0,0,0.5), 0 0 80px rgba(191,160,106,0.04);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
        }
        .fitora-input {
          color: #FFFCF6;
          border: none;
          border-bottom: 1px solid rgba(214,206,193,0.2);
          padding-bottom: 0.6rem;
          font-family: var(--font-montserrat), sans-serif;
          transition: border-color 400ms ease;
          background: transparent;
        }
        .fitora-input::placeholder {
          color: rgba(214,206,193,0.3);
        }
        .fitora-input:focus {
          border-bottom-color: #BFA06A;
          outline: none;
        }
        .fitora-label {
          color: #D6CEC1;
          letter-spacing: 0.1em;
          font-family: var(--font-montserrat), sans-serif;
          font-weight: 500;
          font-size: 0.7rem;
          text-transform: uppercase;
        }
        .fitora-cta {
          background: linear-gradient(135deg, #BFA06A, #8F7447);
          color: #0D0E11;
          letter-spacing: 0.14em;
          font-family: var(--font-montserrat), sans-serif;
          font-weight: 600;
          font-size: 0.72rem;
          text-transform: uppercase;
          box-shadow: 0 8px 24px rgba(191,160,106,0.2);
          transition: opacity 300ms ease, box-shadow 300ms ease, transform 200ms ease;
          cursor: pointer;
        }
        .fitora-cta:hover {
          opacity: 0.92;
          transform: translateY(-1px);
          box-shadow: 0 12px 32px rgba(191,160,106,0.3);
        }
        .fitora-cta:active {
          transform: translateY(0);
          opacity: 0.88;
        }
        .fitora-link {
          color: #BFA06A;
          transition: color 300ms ease;
        }
        .fitora-link:hover {
          color: #FFFCF6;
        }
        .fitora-error {
          background: rgba(191,160,106,0.08);
          border: 1px solid rgba(191,160,106,0.18);
          color: #F4EFE6;
          font-family: var(--font-montserrat), sans-serif;
        }
        .fitora-ambient-orb-1 {
          width: 46rem;
          height: 46rem;
          top: -16rem;
          left: -14rem;
          background: radial-gradient(circle, rgba(191,160,106,0.12), transparent 65%);
          filter: blur(100px);
        }
        .fitora-ambient-orb-2 {
          width: 38rem;
          height: 38rem;
          bottom: -14rem;
          right: -12rem;
          background: radial-gradient(circle, rgba(143,116,71,0.10), transparent 65%);
          filter: blur(100px);
        }
      `}</style>

      <div className="fitora-entry-bg relative flex min-h-screen items-center justify-center p-4">
        {/* Ambient cinematic glow */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="fitora-ambient-orb-1 absolute rounded-full" />
          <div className="fitora-ambient-orb-2 absolute rounded-full" />
        </div>

        {/* Glass card */}
        <div className="fitora-glass-card relative z-10 w-full max-w-md p-8 sm:p-10">
          {/* Wordmark */}
          <p
            className="text-center tracking-[0.25em] uppercase"
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: '0.72rem',
              fontWeight: 600,
              color: '#BFA06A',
            }}
          >
            FITORA
          </p>

          {/* Headline */}
          <h1
            className="mt-6 text-center"
            style={{
              fontFamily: 'var(--font-cormorant), Georgia, serif',
              fontSize: 'clamp(1.5rem, 4vw, 1.85rem)',
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              fontWeight: 500,
              color: '#FFFCF6',
            }}
          >
            Create your StyleDNA
            <br />
            intelligence layer.
          </h1>

          <p
            className="mt-3 text-center"
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.8rem',
              color: '#D6CEC1',
              letterSpacing: '0.01em',
              lineHeight: 1.6,
            }}
          >
            Your style intelligence begins here.
          </p>

          {/* Error state */}
          {errorMessage ? (
            <p className="fitora-error mt-6 rounded-lg px-4 py-2.5 text-sm">
              {errorMessage}
            </p>
          ) : null}

          {/* Form */}
          <form className="mt-8 space-y-5" action={signup}>
            <input type="hidden" name="authPath" value="/signup" />

            <div className="space-y-5">
              <div>
                <label htmlFor="fullName" className="fitora-label block">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  required
                  className="fitora-input mt-2 block w-full text-sm"
                  placeholder="Jane Doe"
                />
              </div>

              <div>
                <label htmlFor="email" className="fitora-label block">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="fitora-input mt-2 block w-full text-sm"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label htmlFor="password" className="fitora-label block">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  className="fitora-input mt-2 block w-full text-sm"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="fitora-cta flex w-full justify-center rounded-lg px-4 py-3 outline-none"
              >
                Begin
              </button>
            </div>
          </form>

          {/* Divider */}
          <div
            className="mx-auto mt-8"
            style={{
              width: '3rem',
              height: '1px',
              background: 'rgba(191,160,106,0.18)',
            }}
          />

          {/* Footer link */}
          <div className="mt-5 text-center">
            <p
              className="text-xs"
              style={{
                color: '#D6CEC1',
                fontFamily: 'var(--font-montserrat), sans-serif',
                letterSpacing: '0.02em',
              }}
            >
              Already have access?{' '}
              <Link
                href="/login"
                className="fitora-link cursor-pointer font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>

        {/* Trust line */}
        <p
          className="absolute bottom-6 left-0 right-0 text-center uppercase"
          style={{
            fontSize: '0.6rem',
            letterSpacing: '0.2em',
            color: 'rgba(214,206,193,0.35)',
            fontFamily: 'var(--font-montserrat), sans-serif',
            fontWeight: 500,
          }}
        >
          Private&nbsp;&nbsp;·&nbsp;&nbsp;Encrypted&nbsp;&nbsp;·&nbsp;&nbsp;Intelligent
        </p>
      </div>
    </>
  )
}
