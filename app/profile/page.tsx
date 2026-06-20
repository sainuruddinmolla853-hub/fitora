'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react'
import AppNav from '@/components/layout/AppNav'

type Theme = 'dark' | 'light'
type Section = 'general' | 'subscription' | 'security' | 'settings' | 'billing'

type User = {
  id: string
  email: string
  name: string
  phone?: string
  avatar?: string
  plan: 'Free' | 'Pro' | 'B2B'
  isPro: boolean
  nextBillingDate?: string
}

type SettingsState = {
  emailNotifications: boolean
  pushNotifications: boolean
  newsUpdates: boolean
  language: string
  themePreference: Theme
}

const MENU_ITEMS: Array<{ key: Section; label: string }> = [
  { key: 'general', label: 'General' },
  { key: 'subscription', label: 'Subscription' },
  { key: 'security', label: 'Security' },
  { key: 'settings', label: 'Settings' },
  { key: 'billing', label: 'Billing' },
]

const defaultUser: User = {
  id: 'me',
  email: 'you@fitora.ai',
  name: 'FITORA User',
  phone: '',
  avatar: '',
  plan: 'Free',
  isPro: false,
}

export default function ProfilePage() {
  const router = useRouter()

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    return localStorage.getItem('fitora-theme') === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    localStorage.setItem('fitora-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const [activeSection, setActiveSection] = useState<Section>('general')
  const [editing, setEditing] = useState<Section | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const [user, setUser] = useState<User>(defaultUser)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [avatar, setAvatar] = useState('')

  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false)

  const [settings, setSettings] = useState<SettingsState>({
    emailNotifications: true,
    pushNotifications: false,
    newsUpdates: true,
    language: 'English',
    themePreference: theme,
  })

  useEffect(() => {
    localStorage.setItem('fitora-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    let mounted = true
    async function loadProfile() {
      setLoading(true)
      setError(null)
      try {
        const response = await fetch('/api/user/me')
        const data = await response.json().catch(() => ({}))
        if (!response.ok) throw new Error('load-failed')

        const loadedUser: User = {
          id: data.id || 'me',
          email: data.email || defaultUser.email,
          name: data.name || defaultUser.name,
          phone: data.phone || '',
          avatar: data.avatar || '',
          plan: data.plan || 'Free',
          isPro: data.plan === 'Pro' || Boolean(data.isPro),
          nextBillingDate: data.nextBillingDate || '',
        }

        if (mounted) {
          setUser(loadedUser)
          setFullName(loadedUser.name)
          setPhone(loadedUser.phone || '')
          setAvatar(loadedUser.avatar || '')
        }
      } catch {
        if (mounted) {
          setError('Failed to load profile. Please try again.')
          setUser(defaultUser)
          setFullName(defaultUser.name)
          setPhone(defaultUser.phone || '')
          setAvatar(defaultUser.avatar || '')
        }
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadProfile()
    return () => {
      mounted = false
    }
  }, [router])

  function clearBanners() {
    setError(null)
    setSuccess(null)
  }

  function activateSection(section: Section) {
    setActiveSection(section)
    setEditing(null)
    clearBanners()
  }

  async function handleGeneralSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    clearBanners()
    if (!fullName.trim()) {
      setError('Full name is required.')
      return
    }

    setLoading(true)
    try {
      const response = await fetch('/api/user/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: fullName.trim(), phone: phone.trim(), avatar }),
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data?.message || 'Request failed')

      setUser((prev) => ({ ...prev, name: fullName.trim(), phone: phone.trim(), avatar }))
      setSuccess('Profile saved.')
      setEditing(null)
    } catch {
      setError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  async function handlePasswordSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    clearBanners()

    if (!currentPassword) return setError('Current password is required.')
    if (newPassword.length < 6) return setError('New password must be at least 6 characters.')
    if (newPassword !== confirmPassword) return setError('Confirm password does not match.')

    setLoading(true)
    try {
      const response = await fetch('/api/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      })

      if (response.ok) {
        setSuccess('Password changed successfully.')
        setCurrentPassword('')
        setNewPassword('')
        setConfirmPassword('')
        setEditing(null)
        return
      }

      if (response.status === 400) setError('Current password incorrect')
      else setError('Something went wrong.')
    } catch {
      setError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  async function saveSettingsPatch(nextSettings: SettingsState) {
    clearBanners()
    setLoading(true)
    try {
      const response = await fetch('/api/user/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nextSettings),
      })
      if (!response.ok) throw new Error('failed')
      setSettings(nextSettings)
      setSuccess('Settings updated.')
    } catch {
      setError('Network error. Please check your connection.')
    } finally {
      setLoading(false)
    }
  }

  function handleAvatarUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return
    const allowed = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowed.includes(file.type)) {
      setError('Invalid file type. Please upload JPG, PNG, or WEBP.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('File size exceeds 5MB. Please upload a smaller image.')
      return
    }
    const localUrl = URL.createObjectURL(file)
    setAvatar(localUrl)
    setSuccess('Avatar updated locally. Click Save to persist.')
  }

  function subscriptionAction() {
    clearBanners()
    if (user.isPro) router.push('/billing')
    else router.push('/pricing')
  }

  const palette = useMemo(
    () =>
      theme === 'dark'
        ? {
            page: 'text-white bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(168,85,247,0.20),transparent_36%),linear-gradient(165deg,#070d1b_0%,#121b33_48%,#1f1a3a_100%)]',
            glass: 'bg-white/10 border-white/15',
            card: 'bg-black/25 border-white/15',
            input: 'bg-white/8 border-white/20 placeholder:text-slate-300 text-white',
            muted: 'text-slate-300',
            ghost: 'bg-white/8 border-white/20 hover:bg-white/14',
          }
        : {
            page: 'text-slate-900 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.35),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)]',
            glass: 'bg-white/85 border-slate-300/80',
            card: 'bg-white/95 border-slate-300/80',
            input: 'bg-white border-slate-300 placeholder:text-slate-400 text-slate-900',
            muted: 'text-slate-600',
            ghost: 'bg-white border-slate-300 hover:bg-slate-50',
          },
    [theme]
  )

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <AppNav />

      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 md:px-8">
        <section className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">My Profile</h1>
          <p className={`mt-3 max-w-2xl text-sm md:text-base ${palette.muted}`}>
            Manage your account, subscriptions, and preferences.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
          <aside className={`rounded-2xl border p-4 backdrop-blur-xl xl:col-span-3 ${palette.card}`}>
            <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-3">
              <div className="h-12 w-12 overflow-hidden rounded-full border border-white/20 bg-white/10">
                {avatar ? <img src={avatar} alt="Avatar" className="h-full w-full object-cover" /> : null}
              </div>
              <div>
                <p className="text-sm font-semibold">{user.name}</p>
                <p className={`text-xs ${palette.muted}`}>{user.email}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 xl:flex-col">
              {MENU_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => activateSection(item.key)}
                  className={`rounded-full border px-3 py-1.5 text-xs text-left xl:rounded-xl xl:px-4 xl:py-2 ${
                    activeSection === item.key ? 'border-violet-300 bg-violet-500/20' : palette.ghost
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </aside>

          <div className={`rounded-2xl border p-5 backdrop-blur-xl md:p-7 xl:col-span-9 ${palette.card}`}>
            {error ? <p className="mb-4 rounded-xl border border-red-300/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p> : null}
            {success ? <p className="mb-4 rounded-xl border border-emerald-300/40 bg-emerald-500/10 px-3 py-2 text-sm text-emerald-200">{success}</p> : null}

            {activeSection === 'general' ? (
              <form onSubmit={handleGeneralSave} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold">General</h2>
                  <button type="button" onClick={() => { clearBanners(); setEditing('general') }} className={`h-10 rounded-full border px-4 text-xs ${palette.ghost}`}>Edit</button>
                </div>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Full name</span>
                  <input
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    disabled={editing !== 'general'}
                    className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Phone</span>
                  <input
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    disabled={editing !== 'general'}
                    className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`}
                    placeholder="+91"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Avatar upload</span>
                  <input type="file" accept="image/jpeg,image/png,image/webp" disabled={editing !== 'general'} onChange={handleAvatarUpload} className={`h-11 w-full rounded-xl border px-3 text-sm outline-none file:mr-3 file:rounded-full file:border-0 file:px-3 file:py-1.5 ${palette.input}`} />
                </label>
                <button type="submit" disabled={loading || editing !== 'general'} className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-5 text-sm font-semibold text-slate-950 disabled:opacity-60">
                  {loading ? 'Saving...' : 'Save'}
                </button>
              </form>
            ) : null}

            {activeSection === 'subscription' ? (
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Subscription</h2>
                <div className="rounded-2xl border border-white/20 bg-white/5 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold">{user.plan} Plan</p>
                      <p className={`text-sm ${palette.muted}`}>
                        {user.isPro ? '₹399/month' : '₹0'} {user.nextBillingDate ? `· Next billing: ${user.nextBillingDate}` : ''}
                      </p>
                    </div>
                    <span className="rounded-full border border-violet-300/50 bg-violet-500/20 px-3 py-1 text-xs font-semibold">
                      {user.isPro ? 'PRO' : 'FREE'}
                    </span>
                  </div>
                  {user.isPro ? (
                    <ul className={`mt-4 space-y-1 text-sm ${palette.muted}`}>
                      <li>Unlimited try-ons</li>
                      <li>HD outputs</li>
                      <li>No ads</li>
                      <li>Priority support</li>
                    </ul>
                  ) : null}
                  <button type="button" onClick={subscriptionAction} className="mt-4 h-11 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-5 text-sm font-semibold text-slate-950">
                    {user.isPro ? 'Manage subscription' : 'Upgrade to Pro'}
                  </button>
                </div>
              </div>
            ) : null}

            {activeSection === 'security' ? (
              <form onSubmit={handlePasswordSave} className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-semibold">Security</h2>
                  <button type="button" onClick={() => { clearBanners(); setEditing('security') }} className={`h-10 rounded-full border px-4 text-xs ${palette.ghost}`}>Edit</button>
                </div>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Current password</span>
                  <input type="password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} disabled={editing !== 'security'} className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">New password</span>
                  <input type="password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} disabled={editing !== 'security'} className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`} />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Confirm new password</span>
                  <input type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} disabled={editing !== 'security'} className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`} />
                </label>
                <label className="flex items-center gap-2 text-sm">
                  <input type="checkbox" checked={twoFactorEnabled} onChange={(event) => setTwoFactorEnabled(event.target.checked)} disabled={editing !== 'security'} />
                  2FA enabled
                </label>
                <button type="submit" disabled={loading || editing !== 'security'} className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-5 text-sm font-semibold text-slate-950 disabled:opacity-60">
                  {loading ? 'Saving...' : 'Save changes'}
                </button>
              </form>
            ) : null}

            {activeSection === 'settings' ? (
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Settings</h2>
                <label className="flex items-center justify-between rounded-xl border border-white/20 bg-white/5 p-3 text-sm">
                  Email notifications
                  <input
                    type="checkbox"
                    checked={settings.emailNotifications}
                    onChange={(event) =>
                      setSettings((prev) => ({ ...prev, emailNotifications: event.target.checked }))
                    }
                  />
                </label>
                <label className="flex items-center justify-between rounded-xl border border-white/20 bg-white/5 p-3 text-sm">
                  Push notifications
                  <input
                    type="checkbox"
                    checked={settings.pushNotifications}
                    onChange={(event) =>
                      setSettings((prev) => ({ ...prev, pushNotifications: event.target.checked }))
                    }
                  />
                </label>
                <label className="flex items-center justify-between rounded-xl border border-white/20 bg-white/5 p-3 text-sm">
                  News and updates
                  <input
                    type="checkbox"
                    checked={settings.newsUpdates}
                    onChange={(event) => setSettings((prev) => ({ ...prev, newsUpdates: event.target.checked }))}
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Language</span>
                  <select
                    value={settings.language}
                    onChange={(event) => setSettings((prev) => ({ ...prev, language: event.target.value }))}
                    className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`}
                  >
                    <option>English</option>
                    <option>Hindi</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-sm font-medium">Theme preference</span>
                  <select
                    value={settings.themePreference}
                    onChange={(event) => {
                      const nextTheme = event.target.value as Theme
                      setSettings((prev) => ({ ...prev, themePreference: nextTheme }))
                      setTheme(nextTheme)
                    }}
                    className={`h-11 w-full rounded-xl border px-3 text-sm outline-none ${palette.input}`}
                  >
                    <option value="dark">Dark</option>
                    <option value="light">Light</option>
                  </select>
                </label>
                <button
                  type="button"
                  onClick={() => saveSettingsPatch(settings)}
                  disabled={loading}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-5 text-sm font-semibold text-slate-950 disabled:opacity-60"
                >
                  {loading ? 'Saving...' : 'Save changes'}
                </button>
              </div>
            ) : null}

            {activeSection === 'billing' ? (
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold">Billing</h2>
                <div className="rounded-xl border border-white/20 bg-white/5 p-4">
                  <p className="text-sm font-medium">Payment method</p>
                  <p className={`mt-1 text-sm ${palette.muted}`}>Visa ending with 4242 · UPI available</p>
                </div>
                <div className="rounded-xl border border-white/20 bg-white/5 p-4">
                  <p className="text-sm font-medium">Invoices</p>
                  <p className={`mt-1 text-sm ${palette.muted}`}>Download your previous invoices and billing statements.</p>
                  <button type="button" onClick={() => router.push('/billing')} className={`mt-3 h-10 rounded-full border px-4 text-xs ${palette.ghost}`}>
                    Download invoice
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  )
}
