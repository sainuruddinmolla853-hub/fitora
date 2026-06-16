import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

/**
 * Middleware handler for Supabase authentication.
 * 
 * WHY: This intercepts EVERY request to the Next.js app to ensure the user's JWT session
 *      is fresh. It seamlessly handles token rotation in the background.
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
          cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
          supabaseResponse = NextResponse.next({
            request,
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        },
      },
    }
  )

  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Route Protection Logic:
  const path = request.nextUrl.pathname
  const isPublicRoute =
    path.startsWith('/login') ||
    path.startsWith('/signup') ||
    path.startsWith('/auth') ||
    path === '/'
  const isProtectedRoute = !isPublicRoute && !path.startsWith('/api') && !path.startsWith('/_next')

  if (!user && isProtectedRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    url.searchParams.set('next', path)
    return NextResponse.redirect(url)
  }

  // Authenticated User Logic (Onboarding Enforcement)
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('onboarding_step')
      .eq('id', user.id)
      .single()

    const step = profile?.onboarding_step || user.app_metadata?.onboarding_step || 'PENDING_DNA'

    // Condition A: Needs Style DNA
    if (step === 'PENDING_DNA' && path !== '/onboarding' && isProtectedRoute) {
      const url = request.nextUrl.clone()
      url.pathname = '/onboarding'
      return NextResponse.redirect(url)
    }

    // Condition B: Needs Wardrobe Items
    if (step === 'PENDING_WARDROBE' && path !== '/wardrobe' && isProtectedRoute) {
      const url = request.nextUrl.clone()
      url.pathname = '/wardrobe' 
      return NextResponse.redirect(url)
    }

    // Condition C: Completed (Block from revisiting onboarding/login)
    if (step === 'COMPLETED' && (path === '/onboarding' || path === '/login' || path === '/signup')) {
      const url = request.nextUrl.clone()
      url.pathname = '/dashboard'
      return NextResponse.redirect(url)
    }
  }

  return supabaseResponse
}
