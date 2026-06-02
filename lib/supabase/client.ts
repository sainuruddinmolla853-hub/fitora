import { createBrowserClient } from '@supabase/ssr'

/**
 * Creates a Supabase client for use in Client Components.
 * 
 * WHY: Next.js App Router requires a specialized client to handle cookies in the browser.
 * SCALABILITY: This client is lightweight and only instantiated once per browser session.
 * SECURITY: Relies on NEXT_PUBLIC_ variables. Row Level Security (RLS) MUST be enabled 
 *           in the database to prevent unauthorized access via this client.
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )
}
