import Link from 'next/link'

export default function SignupConfirmPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 dark:bg-stone-950 p-4">
      <div className="w-full max-w-md space-y-6 bg-white dark:bg-stone-900 p-8 rounded-2xl shadow-sm border border-stone-200 dark:border-stone-800 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50 font-serif">
          Check your email
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400">
          We sent a confirmation link to your inbox. Click the link to verify your account, then you can log in and continue onboarding.
        </p>
        <p className="text-xs text-stone-500 dark:text-stone-500">
          Did not receive it? Check spam, or sign up again with the same email to resend.
        </p>
        <Link
          href="/login"
          className="inline-flex w-full justify-center rounded-md bg-stone-900 dark:bg-stone-100 py-2.5 px-4 text-sm font-medium text-white dark:text-stone-900 hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors"
        >
          Back to login
        </Link>
      </div>
    </div>
  )
}
