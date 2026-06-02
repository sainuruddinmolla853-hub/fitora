'use client'

import { Suspense } from 'react'

import { FormEvent, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'

type Mode = 'login' | 'register'
type Theme = 'dark' | 'light'

type FieldErrors = {
  email?: string
  password?: string
  confirmPassword?: string
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const initialErrors: FieldErrors = {
  email: '',
  password: '',
  confirmPassword: '',
}

function AuthPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [theme, setTheme] = useState<Theme>('dark')
  const [mode, setMode] = useState<Mode>('login')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [errors, setErrors] = useState<FieldErrors>(initialErrors)
  const [globalError, setGlobalError] = useState('')
  const [globalSuccess, setGlobalSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const [forgotCooldown, setForgotCooldown] = useState(0)

  const isLoginValid = email.trim() !== '' && password.trim() !== ''
  const isRegisterValid =
    email.trim() !== '' && password.trim().length >= 6 && confirmPassword.trim() !== ''

  const canSubmit = mode === 'login' ? isLoginValid : isRegisterValid
  const nextTargetParam = searchParams.get('next')
  const nextTarget =
    nextTargetParam && nextTargetParam.startsWith('/') && !nextTargetParam.startsWith('//')
      ? nextTargetParam
      : '/tryon'

  const themeTokens = useMemo(
    () =>
      theme === 'dark'
        ? {
            page: 'bg-[radial-gradient(circle_at_20%_10%,rgba(59,130,246,0.35),transparent_42%),radial-gradient(circle_at_80%_85%,rgba(139,92,246,0.3),transparent_40%),linear-gradient(160deg,#090f1f_0%,#14142a_44%,#24113b_100%)] text-white',
            card: 'bg-white/10 border-white/15 shadow-[0_24px_80px_rgba(10,16,35,0.55)]',
            input:
              'bg-white/6 border-white/20 placeholder:text-slate-300/75 text-white focus:ring-violet-300/60',
            muted: 'text-slate-200/75',
            subtle: 'text-slate-300/80',
            link: 'text-violet-200 hover:text-violet-100',
            tabInactive: 'text-slate-300 hover:text-white',
            inlineError: 'text-red-300',
            globalError: 'text-red-200 bg-red-500/15 border-red-300/30',
            globalSuccess: 'text-emerald-100 bg-emerald-500/15 border-emerald-300/30',
          }
        : {
            page: 'bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.22),transparent_40%),radial-gradient(circle_at_85%_85%,rgba(167,139,250,0.2),transparent_36%),linear-gradient(160deg,#f8fafc_0%,#eef2ff_45%,#f5f3ff_100%)] text-slate-900',
            card: 'bg-white/85 border-slate-300/80 shadow-[0_24px_70px_rgba(71,85,105,0.24)]',
            input:
              'bg-white border-slate-300 placeholder:text-slate-400 text-slate-900 focus:ring-violet-500/60',
            muted: 'text-slate-700/90',
            subtle: 'text-slate-600/90',
            link: 'text-indigo-700 hover:text-indigo-800',
            tabInactive: 'text-slate-500 hover:text-slate-700',
            inlineError: 'text-red-600',
            globalError: 'text-red-700 bg-red-50 border-red-200',
            globalSuccess: 'text-emerald-700 bg-emerald-50 border-emerald-200',
          },
    [theme]
  )

  useEffect(() => {
    if (forgotCooldown <= 0) return
    const timer = window.setInterval(() => {
      setForgotCooldown((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [forgotCooldown])

  function resetMessages() {
    setGlobalError('')
    setGlobalSuccess('')
  }

  function switchMode(nextMode: Mode) {
    setMode(nextMode)
    setErrors(initialErrors)
    resetMessages()
    setLoading(false)
  }

  function validate(currentMode: Mode): FieldErrors {
    const nextErrors: FieldErrors = {}

    if (!email.trim()) {
      nextErrors.email = 'Email is required'
    } else if (!EMAIL_REGEX.test(email)) {
      nextErrors.email = 'Invalid email address'
    }

    if (!password.trim()) {
      nextErrors.password = 'Password is required'
    } else if (currentMode === 'register' && password.trim().length < 6) {
      nextErrors.password = 'Password must be at least 6 characters'
    }

    if (currentMode === 'register') {
      if (!confirmPassword.trim()) {
        nextErrors.confirmPassword = 'Confirm Password is required'
      } else if (confirmPassword !== password) {
        nextErrors.confirmPassword = 'Passwords do not match'
      }
    }

    return nextErrors
  }

  async function handleForgotPassword() {
    resetMessages()

    if (!email.trim()) {
      setErrors((prev) => ({ ...prev, email: 'Enter your email first' }))
      return
    }
    if (!EMAIL_REGEX.test(email)) {
      setErrors((prev) => ({ ...prev, email: 'Invalid email address' }))
      return
    }

    try {
      const response = await fetch('/api/auth/forgot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (response.ok) {
        setGlobalSuccess('Password reset code sent. Please check your email.')
        setForgotCooldown(60)
      } else {
        setGlobalError('Request failed')
      }
    } catch {
      setGlobalError('Network error. Please check your connection')
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    resetMessages()

    const nextErrors = validate(mode)
    setErrors({ ...initialErrors, ...nextErrors })

    if (Object.keys(nextErrors).length > 0) return

    setLoading(true)

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register'
      const payload = { email, password }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const result = await response.json().catch(() => ({}))

      if (response.ok) {
        const token = typeof result?.token === 'string' ? result.token : ''
        if (token) localStorage.setItem('fitora_token', token)

        if (mode === 'login') {
          router.push(nextTarget)
        } else {
          setGlobalSuccess('Registration successful. Redirecting to confirmation...')
          router.push('/confirm-email')
        }
        return
      }

      if (mode === 'login') {
        if (response.status === 400) setGlobalError('Invalid email or password')
        else if (response.status === 500) setGlobalError('Something went wrong. Please try again')
        else setGlobalError(result?.message || 'Request failed')
      } else {
        if (response.status === 409) {
          setGlobalError('User with this email already exists. Please login')
        } else if (response.status === 500) {
          setGlobalError('Registration failed. Please try again')
        } else {
          setGlobalError(result?.message || 'Request failed')
        }
      }
    } catch {
      setGlobalError('Network error. Please check your connection')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className={`relative min-h-screen overflow-hidden ${themeTokens.page}`}>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-0 h-[30rem] w-[30rem] rounded-full bg-violet-500/20 blur-[110px] animate-[pulse_9s_ease-in-out_infinite]" />
        <div className="absolute -right-28 bottom-0 h-[28rem] w-[28rem] rounded-full bg-blue-500/20 blur-[110px] animate-[pulse_10s_ease-in-out_infinite]" />
      </div>

      <button
        type="button"
        onClick={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        className="absolute right-4 top-4 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-md transition-colors duration-200 hover:bg-white/20 md:right-8 md:top-8"
        aria-label="Toggle dark and light mode"
      >
        {theme === 'dark' ? (
          <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 1 0 9.79 9.79Z" />
          </svg>
        ) : (
          <svg className="h-5 w-5 text-slate-900" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
        )}
      </button>

      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div
          className={`grid w-full max-w-4xl overflow-hidden rounded-3xl border backdrop-blur-xl transition-colors duration-200 lg:grid-cols-2 ${themeTokens.card}`}
        >
          <div className="relative hidden min-h-[580px] items-center justify-center border-r border-white/10 p-10 lg:flex">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.15),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(139,92,246,0.25),transparent_45%)]" />
            <div className="relative w-full max-w-xs rounded-2xl border border-white/20 bg-black/20 p-6 text-center">
              <div className="mx-auto mb-5 h-28 w-28 rounded-full border border-violet-200/50 bg-gradient-to-br from-indigo-400/30 to-violet-300/20" />
              <p className="font-medium tracking-wide">Virtual try-on mirror</p>
              <p className={`mt-2 text-sm ${themeTokens.subtle}`}>
                Immersive fashion preview space reserved for artwork.
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8 md:p-10">
            <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">Welcome to FITORA</h1>
            <p className={`mt-2 text-sm sm:text-base ${themeTokens.muted}`}>Your Virtual Mirror for Fashion</p>

            <div className="mt-7 flex items-center gap-7 border-b border-white/15 pb-2">
              <button
                type="button"
                onClick={() => switchMode('login')}
                className={`relative pb-2 text-sm font-medium transition-colors ${mode === 'login' ? 'text-current' : themeTokens.tabInactive}`}
              >
                Login
                {mode === 'login' && (
                  <span className="absolute -bottom-[9px] left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-violet-300 to-cyan-300" />
                )}
              </button>
              <button
                type="button"
                onClick={() => switchMode('register')}
                className={`relative pb-2 text-sm font-medium transition-colors ${mode === 'register' ? 'text-current' : themeTokens.tabInactive}`}
              >
                Register
                {mode === 'register' && (
                  <span className="absolute -bottom-[9px] left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-violet-300 to-cyan-300" />
                )}
              </button>
            </div>

            <form className="mt-7 space-y-4" onSubmit={handleSubmit} noValidate>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className={`h-12 w-full rounded-full border px-4 text-sm outline-none transition-all focus:ring-2 ${themeTokens.input} ${errors.email ? 'border-red-400' : ''}`}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
                {errors.email ? <p className={`mt-1.5 text-xs ${themeTokens.inlineError}`}>{errors.email}</p> : null}
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className={`h-12 w-full rounded-full border px-4 text-sm outline-none transition-all focus:ring-2 ${themeTokens.input} ${errors.password ? 'border-red-400' : ''}`}
                  placeholder="Enter your password"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                  required
                />
                {errors.password ? (
                  <p className={`mt-1.5 text-xs ${themeTokens.inlineError}`}>{errors.password}</p>
                ) : null}
              </div>

              {mode === 'register' && (
                <div>
                  <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium">
                    Confirm Password
                  </label>
                  <input
                    id="confirmPassword"
                    type="password"
                    value={confirmPassword}
                    onChange={(event) => setConfirmPassword(event.target.value)}
                    className={`h-12 w-full rounded-full border px-4 text-sm outline-none transition-all focus:ring-2 ${themeTokens.input} ${errors.confirmPassword ? 'border-red-400' : ''}`}
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    required
                  />
                  {errors.confirmPassword ? (
                    <p className={`mt-1.5 text-xs ${themeTokens.inlineError}`}>{errors.confirmPassword}</p>
                  ) : null}
                </div>
              )}

              {mode === 'login' ? (
                <div className="pt-1 text-right">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={forgotCooldown > 0}
                    className={`text-xs transition-colors ${themeTokens.link} ${forgotCooldown > 0 ? 'opacity-60' : ''}`}
                  >
                    {forgotCooldown > 0 ? `Forgot password? Retry in ${forgotCooldown}s` : 'Forgot password?'}
                  </button>
                </div>
              ) : null}

              <button
                type="submit"
                disabled={!canSubmit || loading}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-6 text-sm font-semibold text-slate-950 transition duration-200 hover:shadow-[0_0_26px_rgba(167,139,250,0.7)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-900 border-t-transparent" />
                    Loading...
                  </>
                ) : mode === 'login' ? (
                  'Login'
                ) : (
                  'Register'
                )}
              </button>

              {globalError ? (
                <p className={`rounded-xl border px-3 py-2 text-xs ${themeTokens.globalError}`}>{globalError}</p>
              ) : null}

              {globalSuccess ? (
                <p className={`rounded-xl border px-3 py-2 text-xs ${themeTokens.globalSuccess}`}>{globalSuccess}</p>
              ) : null}
            </form>

            <p className={`mt-4 text-xs ${themeTokens.muted}`}>
              {mode === 'login' ? (
                <>
                  Don&apos;t have an account?{' '}
                  <button type="button" onClick={() => switchMode('register')} className={`${themeTokens.link}`}>
                    Register
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button type="button" onClick={() => switchMode('login')} className={`${themeTokens.link}`}>
                    Login
                  </button>
                </>
              )}
            </p>

            <p className={`mt-4 text-[11px] leading-relaxed ${themeTokens.subtle}`}>
              By continuing, you agree to our Terms of Service and Privacy Policy.
            </p>

            <div className="mt-6 text-xs">
              <Link href="/" className={`transition-colors ${themeTokens.link}`}>
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

// Wrapper to satisfy Next.js static generation (useSearchParams needs Suspense)
export default function AuthPageWrapper() {
  return (
    <Suspense fallback={<div />}>
      <AuthPage />
    </Suspense>
  );
}
