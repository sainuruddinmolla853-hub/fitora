import { createServerClient } from '@supabase/ssr'
import { NextResponse, type NextRequest } from 'next/server'

/**
 * Middleware handler for Supabase authentication.
 * 
 * WHY: This intercepts EVERY request to the Next.js app to ensure the user's JWT session
 *      is fresh. It seamlessly handles token rotation in the background.
 * TRADEOFFS: Adds a slight latency overhead (~10-30ms) to every request at the edge.
 * SCALABILITY: Highly scalable as it runs on Vercel Edge.
 * SECURITY: Prevents stale/expired tokens from causing random 401 errors.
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

  // IMPORTANT: Avoid writing any logic between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make it very hard to debug
  // issues with cross-site request forgery (CSRF) and session caching.
  const {
    data: { user },
  } = await supabase.auth.getUser()

  // Route Protection Logic:
  // If the user is NOT logged in and trying to access an authenticated route, redirect to /login
  // Protect routes starting with /dashboard, /wardrobe, /tryon, /chat, etc.
  const protectedRoutes = ['/dashboard', '/wardrobe', '/tryon', '/chat', '/profile', '/style-dna']
  const isProtectedRoute = protectedRoutes.some(route => request.nextUrl.pathname.startsWith(route))

  if (!user && isProtectedRoute) {
    const url = request.nextUrl.clone()
    url.pathname = '/login'
    return NextResponse.redirect(url)
  }

  return supabaseResponse
}
