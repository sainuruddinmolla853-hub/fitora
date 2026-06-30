'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { headers } from 'next/headers'

const AUTH_PATHS = new Set(['/auth', '/login', '/signup'])
const DEFAULT_APP_PATH = '/wardrobe'

const BLOCKED_NEXT_ROUTES = [
  '/login',
  '/signup',
  '/auth',
  '/auth/callback',
]

async function getOrigin() {
  const host = (await headers()).get('host')
  const protocol = host?.includes('localhost') ? 'http' : 'https'
  return `${protocol}://${host}`
}

async function authCallbackUrl(next = '/onboarding') {
  const origin = await getOrigin()
  return `${origin}/auth/callback?next=${encodeURIComponent(next)}`
}

function getAuthPath(formData: FormData, fallback: '/login' | '/signup') {
  const authPath = formData.get('authPath')
  return typeof authPath === 'string' && AUTH_PATHS.has(authPath) ? authPath : fallback
}

function sanitizeNextPath(value: FormDataEntryValue | null) {
  if (typeof value !== 'string') return DEFAULT_APP_PATH

  const next = value.trim()

  if (!next) return DEFAULT_APP_PATH
  if (!next.startsWith('/')) return DEFAULT_APP_PATH
  if (next.startsWith('//')) return DEFAULT_APP_PATH
  if (next.includes('://')) return DEFAULT_APP_PATH
  if (next.includes('\\')) return DEFAULT_APP_PATH
  if (/[\u0000-\u001F\u007F]/.test(next)) return DEFAULT_APP_PATH

  const pathOnly = next.split(/[?#]/)[0]
  const isBlockedRoute = BLOCKED_NEXT_ROUTES.some(
    (route) => pathOnly === route || pathOnly.startsWith(`${route}/`)
  )

  if (isBlockedRoute) return DEFAULT_APP_PATH

  return next
}

function getNextPath(formData: FormData) {
  return sanitizeNextPath(formData.get('next'))
}

function redirectWithError(path: string, message: string, next?: string): never {
  const params = new URLSearchParams({ error: message })

  if (next) {
    params.set('next', next)
  }

  redirect(`${path}?${params.toString()}`)
}

export async function login(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const authPath = getAuthPath(formData, '/login')
  const next = getNextPath(formData)

  if (!email || !password) {
    redirectWithError(authPath, 'Email and password are required', next)
  }

  const supabase = await createClient()

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    console.error('Auth error:', error.message)

    if (error.message.toLowerCase().includes('email not confirmed')) {
      redirectWithError(authPath, 'email_not_confirmed', next)
    }

    redirectWithError(authPath, error.message, next)
  }

  redirect(next)
}

export async function signup(formData: FormData) {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('fullName') as string
  const authPath = getAuthPath(formData, '/signup')

  if (!fullName || !email || !password) {
    redirectWithError(authPath, 'Full name, email, and password are required')
  }

  const supabase = await createClient()

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: await authCallbackUrl('/onboarding'),
      data: {
        full_name: fullName,
      },
    },
  })

  if (error) {
    console.error('Auth error:', error.message)
    redirectWithError(authPath, error.message)
  }

  const isEmailConfirmed = !!data.user?.email_confirmed_at

  if (!isEmailConfirmed && !data.session) {
    redirect(authPath === '/auth' ? '/auth?confirm=true' : '/signup/confirm')
  }

  redirect('/onboarding')
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
