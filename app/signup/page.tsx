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
    <div className="flex min-h-screen items-center justify-center bg-stone-50 dark:bg-stone-950 p-4">
      <div className="w-full max-w-md space-y-8 bg-white dark:bg-stone-900 p-8 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-800">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-50 font-serif">
            Join FITORA
          </h2>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Create your account to unlock your personal AI stylist.
          </p>
        </div>

        {errorMessage ? (
          <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
            {errorMessage}
          </p>
        ) : null}

        <form className="mt-8 space-y-6" action={signup}>
          <input type="hidden" name="authPath" value="/signup" />
          <div className="space-y-4 rounded-md shadow-sm">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-stone-700 dark:text-stone-300">
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                className="relative block w-full appearance-none rounded-md border border-stone-300 dark:border-stone-700 px-3 py-2 text-stone-900 dark:text-stone-100 placeholder-stone-500 focus:z-10 focus:border-stone-500 focus:outline-none focus:ring-stone-500 sm:text-sm bg-transparent mt-1"
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-stone-700 dark:text-stone-300">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="relative block w-full appearance-none rounded-md border border-stone-300 dark:border-stone-700 px-3 py-2 text-stone-900 dark:text-stone-100 placeholder-stone-500 focus:z-10 focus:border-stone-500 focus:outline-none focus:ring-stone-500 sm:text-sm bg-transparent mt-1"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-stone-700 dark:text-stone-300">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                className="relative block w-full appearance-none rounded-md border border-stone-300 dark:border-stone-700 px-3 py-2 text-stone-900 dark:text-stone-100 placeholder-stone-500 focus:z-10 focus:border-stone-500 focus:outline-none focus:ring-stone-500 sm:text-sm bg-transparent mt-1"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative flex w-full justify-center rounded-md border border-transparent bg-stone-900 dark:bg-stone-100 py-2.5 px-4 text-sm font-medium text-white dark:text-stone-900 hover:bg-stone-800 dark:hover:bg-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 focus:ring-offset-2 transition-colors duration-200"
            >
              Create Account
            </button>
          </div>
        </form>
        
        <div className="text-center mt-4">
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-stone-900 dark:text-stone-50 hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
