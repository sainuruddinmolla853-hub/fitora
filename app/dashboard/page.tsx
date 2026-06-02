'use client'

import { Suspense } from 'react'

import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import AppNav from '@/components/layout/AppNav'

type Theme = 'dark' | 'light'
type RangeKey = '7d' | '30d' | '90d'

type Kpis = {
  total_try_ons: number
  unique_users: number
  conversion_rate: number
  revenue: number
  avg_session_time: number
}

type TimePoint = {
  date: string
  value: number
}

type DevicePoint = {
  label: string
  value: number
}

type RegionPoint = {
  city: string
  value: number
}

type RecentAction = {
  timestamp: string
  user: string
  product: string
  fitScore: number
  converted: boolean
}

type ChartsData = {
  timeSeries: TimePoint[]
  deviceBreakdown: DevicePoint[]
  regionData: RegionPoint[]
}

const fallbackKpis: Kpis = {
  total_try_ons: 12450,
  unique_users: 3890,
  conversion_rate: 12.7,
  revenue: 528000,
  avg_session_time: 96,
}

const fallbackCharts: ChartsData = {
  timeSeries: [
    { date: '01', value: 220 },
    { date: '05', value: 245 },
    { date: '10', value: 300 },
    { date: '15', value: 280 },
    { date: '20', value: 335 },
    { date: '25', value: 375 },
    { date: '30', value: 420 },
  ],
  deviceBreakdown: [
    { label: 'Mobile', value: 64 },
    { label: 'Desktop', value: 28 },
    { label: 'Tablet', value: 8 },
  ],
  regionData: [
    { city: 'Mumbai', value: 320 },
    { city: 'Delhi', value: 280 },
    { city: 'Bangalore', value: 235 },
    { city: 'Hyderabad', value: 180 },
  ],
}

const fallbackActions: RecentAction[] = [
  {
    timestamp: '2026-05-06 02:18',
    user: 'a***9@brand.com',
    product: 'Noir Tailored Blazer',
    fitScore: 92,
    converted: true,
  },
  {
    timestamp: '2026-05-06 01:42',
    user: 's***1@brand.com',
    product: 'Ivory Evening Dress',
    fitScore: 84,
    converted: false,
  },
  {
    timestamp: '2026-05-06 00:58',
    user: 'm***7@brand.com',
    product: 'Urban Street Jacket',
    fitScore: 76,
    converted: true,
  },
]

function getRangeLabel(range: RangeKey) {
  if (range === '7d') return 'Last 7 days'
  if (range === '90d') return 'Last 90 days'
  return 'Last 30 days'
}

function DashboardPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === 'undefined') return 'dark'
    const stored = localStorage.getItem('fitora_theme')
    return stored === 'light' ? 'light' : 'dark'
  })

  const [range, setRange] = useState<RangeKey>(() => {
    const queryRange = searchParams.get('range')
    if (queryRange === '7d' || queryRange === '30d' || queryRange === '90d') return queryRange
    return '30d'
  })

  const [authorized, setAuthorized] = useState<boolean | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [kpis, setKpis] = useState<Kpis>(fallbackKpis)
  const [chartsData, setChartsData] = useState<ChartsData>(fallbackCharts)
  const [recentActions, setRecentActions] = useState<RecentAction[]>([])

  useEffect(() => {
    localStorage.setItem('fitora_theme', theme)
  }, [theme])

  const loadAnalytics = useCallback(
    async (nextRange: RangeKey) => {
      const token = localStorage.getItem('fitora_token')
      if (!token) {
        router.replace('/login?next=/dashboard')
        return
      }

      const role = localStorage.getItem('fitora_role')
      if (role && role !== 'seller' && role !== 'brand' && role !== 'admin') {
        setAuthorized(false)
        setLoading(false)
        return
      }

      setAuthorized(true)
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(`/api/analytics/brand?range=${nextRange}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
        const data = await response.json().catch(() => ({}))

        if (response.status === 401) {
          router.replace('/login?next=/dashboard')
          return
        }

        if (response.status === 403) {
          setAuthorized(false)
          return
        }

        if (!response.ok) {
          throw new Error(data?.message || 'Failed')
        }

        setKpis({
          total_try_ons: data?.kpis?.total_try_ons ?? 0,
          unique_users: data?.kpis?.unique_users ?? 0,
          conversion_rate: data?.kpis?.conversion_rate ?? 0,
          revenue: data?.kpis?.revenue ?? 0,
          avg_session_time: data?.kpis?.avg_session_time ?? 0,
        })
        setChartsData({
          timeSeries: Array.isArray(data?.charts?.timeSeries) ? data.charts.timeSeries : [],
          deviceBreakdown: Array.isArray(data?.charts?.deviceBreakdown)
            ? data.charts.deviceBreakdown
            : [],
          regionData: Array.isArray(data?.charts?.regionData) ? data.charts.regionData : [],
        })
        setRecentActions(Array.isArray(data?.recentActions) ? data.recentActions : [])
      } catch {
        setError('Failed to load data for this section.')
        setKpis(fallbackKpis)
        setChartsData(fallbackCharts)
        setRecentActions(fallbackActions)
      } finally {
        setLoading(false)
      }
    },
    [router]
  )

  useEffect(() => {
    const id = window.setTimeout(() => {
      void loadAnalytics(range)
    }, 0)
    return () => window.clearTimeout(id)
  }, [loadAnalytics, range])

  const palette = useMemo(
    () =>
      theme === 'dark'
        ? {
            page: 'text-white bg-[radial-gradient(circle_at_20%_10%,rgba(56,189,248,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(168,85,247,0.20),transparent_36%),linear-gradient(165deg,#070d1b_0%,#121b33_48%,#1f1a3a_100%)]',
            glass: 'bg-white/10 border-white/15',
            card: 'bg-black/25 border-white/15',
            muted: 'text-slate-300',
            ghost: 'bg-white/8 border-white/20 hover:bg-white/14',
            chartCanvas: 'bg-white/7 border-white/15',
          }
        : {
            page: 'text-slate-900 bg-[radial-gradient(circle_at_20%_10%,rgba(96,165,250,0.20),transparent_38%),radial-gradient(circle_at_80%_85%,rgba(196,181,253,0.35),transparent_36%),linear-gradient(165deg,#f8fafc_0%,#eef2ff_48%,#f5f3ff_100%)]',
            glass: 'bg-white/85 border-slate-300/80',
            card: 'bg-white/95 border-slate-300/80',
            muted: 'text-slate-600',
            ghost: 'bg-white border-slate-300 hover:bg-slate-50',
            chartCanvas: 'bg-slate-50 border-slate-300/80',
          },
    [theme]
  )

  if (authorized === false) {
    return (
      <main className={`min-h-screen ${palette.page}`}>
        <div className="mx-auto flex min-h-screen w-full max-w-4xl items-center justify-center px-4">
          <div className={`w-full rounded-2xl border p-8 text-center ${palette.card}`}>
            <h1 className="text-2xl font-semibold">You do not have permission to view this dashboard.</h1>
            <p className={`mt-2 ${palette.muted}`}>This area is available for brand and seller accounts only.</p>
            <button
              type="button"
              onClick={() => router.push('/profile')}
              className="mt-5 h-11 rounded-full bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 px-5 text-sm font-semibold text-slate-950"
            >
              Go to Profile
            </button>
          </div>
        </div>
      </main>
    )
  }

  const maxTimeSeries = Math.max(...chartsData.timeSeries.map((d) => d.value), 1)

  return (
    <main className={`min-h-screen ${palette.page}`}>
      <AppNav />

      <div className="mx-auto w-full max-w-7xl px-4 pb-10 pt-8 md:px-8 md:pt-12">
        <section className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">Your Dashboard</h1>
            <p className={`mt-3 max-w-2xl text-sm md:text-base ${palette.muted}`}>
              Monitor AI try-ons, conversions, and revenue at a glance.
            </p>
          </div>
          <select
            value={range}
            onChange={(event) => setRange(event.target.value as RangeKey)}
            className={`h-11 rounded-full border px-4 text-sm outline-none ${palette.ghost}`}
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </section>

        {error ? (
          <p className="mb-4 rounded-xl border border-red-300/40 bg-red-500/10 px-3 py-2 text-sm text-red-200">
            {error}
          </p>
        ) : null}

        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: 'Total Try-ons', value: kpis.total_try_ons, trend: '+12% vs last month' },
            { label: 'Unique Users', value: kpis.unique_users, trend: '+7% vs last month' },
            { label: 'Conversion Rate (%)', value: `${kpis.conversion_rate}%`, trend: '+1.9 pts' },
            { label: 'Revenue (Rs)', value: kpis.revenue.toLocaleString(), trend: '+18% vs last month' },
          ].map((item) => (
            <article
              key={item.label}
              className={`rounded-2xl border p-5 backdrop-blur-xl transition duration-200 hover:scale-[1.02] hover:shadow-[0_0_26px_rgba(139,92,246,0.26)] ${palette.card}`}
            >
              {loading ? (
                <div className="space-y-3">
                  <div className="h-3 w-24 animate-pulse rounded bg-white/15" />
                  <div className="h-8 w-28 animate-pulse rounded bg-white/15" />
                  <div className="h-3 w-20 animate-pulse rounded bg-white/15" />
                </div>
              ) : (
                <>
                  <p className={`text-sm ${palette.muted}`}>{item.label}</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight">{item.value}</p>
                  <p className="mt-2 text-xs text-emerald-300">{item.trend}</p>
                </>
              )}
            </article>
          ))}
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-12">
          <article className={`rounded-2xl border p-5 backdrop-blur-xl xl:col-span-7 ${palette.card}`}>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">Try-ons Over Time</h2>
              <p className={`text-xs ${palette.muted}`}>{getRangeLabel(range)}</p>
            </div>
            <div className={`rounded-xl border p-4 ${palette.chartCanvas}`}>
              {loading ? (
                <div className="h-44 animate-pulse rounded bg-white/10" />
              ) : (
                <div className="flex h-44 items-end gap-2">
                  {chartsData.timeSeries.map((point) => (
                    <div key={point.date} className="flex flex-1 flex-col items-center gap-2">
                      <div
                        className="w-full rounded-t bg-gradient-to-t from-indigo-500/70 to-violet-400/70"
                        style={{ height: `${(point.value / maxTimeSeries) * 100}%` }}
                      />
                      <span className={`text-[10px] ${palette.muted}`}>{point.date}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>

          <article className={`rounded-2xl border p-5 backdrop-blur-xl xl:col-span-5 ${palette.card}`}>
            <h2 className="mb-4 text-lg font-semibold">Device Breakdown</h2>
            <div className={`rounded-xl border p-4 ${palette.chartCanvas}`}>
              {loading ? (
                <div className="h-44 animate-pulse rounded bg-white/10" />
              ) : (
                <div className="space-y-3">
                  {chartsData.deviceBreakdown.map((item) => (
                    <div key={item.label}>
                      <div className="mb-1 flex items-center justify-between text-xs">
                        <span>{item.label}</span>
                        <span className={palette.muted}>{item.value}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-white/10">
                        <div className="h-2 rounded-full bg-gradient-to-r from-indigo-400 to-violet-400" style={{ width: `${item.value}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>

          <article className={`rounded-2xl border p-5 backdrop-blur-xl xl:col-span-12 ${palette.card}`}>
            <h2 className="mb-4 text-lg font-semibold">Top Cities</h2>
            <div className={`rounded-xl border p-4 ${palette.chartCanvas}`}>
              {loading ? (
                <div className="h-28 animate-pulse rounded bg-white/10" />
              ) : (
                <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
                  {chartsData.regionData.map((city) => (
                    <div key={city.city} className="rounded-lg border border-white/15 bg-white/5 p-3">
                      <p className="text-sm font-medium">{city.city}</p>
                      <p className={`mt-1 text-xs ${palette.muted}`}>{city.value} try-ons</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </article>
        </section>

        <section className={`mt-6 rounded-2xl border p-5 backdrop-blur-xl ${palette.card}`}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Try-on Actions</h2>
            <p className={`text-xs ${palette.muted}`}>Latest 10 events</p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-[720px] w-full text-left text-sm">
              <thead>
                <tr className={`border-b ${theme === 'dark' ? 'border-white/20' : 'border-slate-300/90'}`}>
                  <th className="px-3 py-2 font-medium">Timestamp</th>
                  <th className="px-3 py-2 font-medium">User</th>
                  <th className="px-3 py-2 font-medium">Product</th>
                  <th className="px-3 py-2 font-medium">Fit Score</th>
                  <th className="px-3 py-2 font-medium">Converted</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <tr key={`skeleton-${i}`} className="border-b border-white/10">
                      <td className="px-3 py-3">
                        <div className="h-3 w-28 animate-pulse rounded bg-white/15" />
                      </td>
                      <td className="px-3 py-3">
                        <div className="h-3 w-24 animate-pulse rounded bg-white/15" />
                      </td>
                      <td className="px-3 py-3">
                        <div className="h-3 w-32 animate-pulse rounded bg-white/15" />
                      </td>
                      <td className="px-3 py-3">
                        <div className="h-3 w-10 animate-pulse rounded bg-white/15" />
                      </td>
                      <td className="px-3 py-3">
                        <div className="h-3 w-14 animate-pulse rounded bg-white/15" />
                      </td>
                    </tr>
                  ))
                ) : recentActions.length === 0 ? (
                  <tr>
                    <td className={`px-3 py-6 text-sm ${palette.muted}`} colSpan={5}>
                      No data yet. Try-on activity will appear here once your widget is live.
                    </td>
                  </tr>
                ) : (
                  recentActions.map((action) => (
                    <tr key={`${action.timestamp}-${action.user}`} className="border-b border-white/10">
                      <td className="px-3 py-2">{action.timestamp}</td>
                      <td className="px-3 py-2">{action.user}</td>
                      <td className="px-3 py-2">{action.product}</td>
                      <td className="px-3 py-2">{action.fitScore}%</td>
                      <td className="px-3 py-2">{action.converted ? 'Y' : 'N'}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}

// Wrapper to satisfy Next.js static generation (useSearchParams needs Suspense)
export default function DashboardPageWrapper() {
  return (
    <Suspense fallback={<div />}>
      <DashboardPage />
    </Suspense>
  );
}
