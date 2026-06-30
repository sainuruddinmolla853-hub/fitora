import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/features',
  '/pricing',
  '/login',
  '/signup',
  '/signup/confirm',
  '/auth',
  '/aura',
  '/tryon',
  '/chat',
  '/stylist',
  '/product-library',
  '/seller',
  '/customer',
  '/api-docs',
  '/thank-you',
]

const PROTECTED_ROUTES = [
  '/wardrobe',
  '/profile',
  '/dashboard',
  '/onboarding',
]

function matchesRoute(path: string, routes: string[]) {
  return routes.some((route) => path === route || path.startsWith(`${route}/`))
}

function isAuthEntryRoute(path: string) {
  return (
    path === '/login' ||
    path.startsWith('/login/') ||
    path === '/signup' ||
    path.startsWith('/signup/') ||
    path === '/auth'
  )
}

function isInternalRoute(path: string) {
  return (
    path.startsWith('/api') ||
    path.startsWith('/_next') ||
    path === '/favicon.ico' ||
    path.includes('.')
  )
}

function getAppDestination(step: string) {
  if (step === 'PENDING_DNA') return '/onboarding'
  return '/wardrobe'
}

function redirectTo(request: NextRequest, pathname: string) {
  const url = request.nextUrl.clone()
  url.pathname = pathname
  url.search = ''
  return NextResponse.redirect(url)
}

function redirectToLogin(request: NextRequest) {
  const url = request.nextUrl.clone()
  const nextPath = `${request.nextUrl.pathname}${request.nextUrl.search}`

  url.pathname = '/login'
  url.search = ''
  url.searchParams.set('next', nextPath)

  return NextResponse.redirect(url)
}

/**
 * Keeps Supabase auth cookies fresh and protects only true private routes.
 *
 * Important:
 * Public feature/marketing pages are never redirected based on onboarding state.
 * This prevents /about, /features, /pricing, /aura, and /tryon from being hijacked into /wardrobe.
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({
    request,
  })

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value)
          })

          supabaseResponse = NextResponse.next({
            request,
          })

          cookiesToSet.forEach(({ name, value, options }) => {
            supabaseResponse.cookies.set(name, value, options)
          })
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  const path = request.nextUrl.pathname

  if (isInternalRoute(path)) {
    return supabaseResponse
  }

  const isPublicRoute = matchesRoute(path, PUBLIC_ROUTES)
  const isProtectedRoute = matchesRoute(path, PROTECTED_ROUTES)
  const isAuthEntry = isAuthEntryRoute(path)

  if (!user) {
    if (isProtectedRoute) {
      return redirectToLogin(request)
    }

    return supabaseResponse
  }

  if (isPublicRoute && !isAuthEntry) {
    return supabaseResponse
  }

  if (!isProtectedRoute && !isAuthEntry) {
    return supabaseResponse
  }

  const { data: profile } = await supabase
    .from('profiles')
    .select('onboarding_step')
    .eq('id', user.id)
    .maybeSingle()

  const step =
    profile?.onboarding_step ||
    user.app_metadata?.onboarding_step ||
    'PENDING_DNA'

  if (isAuthEntry) {
    return redirectTo(request, getAppDestination(step))
  }

  if (step === 'PENDING_DNA' && isProtectedRoute && path !== '/onboarding') {
    return redirectTo(request, '/onboarding')
  }

  if (step === 'PENDING_WARDROBE') {
    if (path === '/onboarding' || path === '/profile' || path === '/dashboard') {
      return redirectTo(request, '/wardrobe')
    }

    return supabaseResponse
  }

  if (step === 'COMPLETED' && path === '/onboarding') {
    return redirectTo(request, '/wardrobe')
  }

  return supabaseResponse
}
