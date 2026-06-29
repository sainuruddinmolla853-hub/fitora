'use client'

import { useState } from 'react'

function EyeIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M2.25 12s3.5-6.75 9.75-6.75S21.75 12 21.75 12s-3.5 6.75-9.75 6.75S2.25 12 2.25 12Z" />
            <circle cx="12" cy="12" r="2.75" />
        </svg>
    )
}

function EyeOffIcon() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M3 3l18 18" />
            <path d="M10.58 10.58A2 2 0 0 0 12 14a2 2 0 0 0 1.42-.58" />
            <path d="M9.88 5.28A9.3 9.3 0 0 1 12 5.04c6.25 0 9.75 6.96 9.75 6.96a18 18 0 0 1-2.45 3.34" />
            <path d="M6.11 6.7C3.6 8.52 2.25 12 2.25 12s3.5 6.96 9.75 6.96a9.7 9.7 0 0 0 4.08-.9" />
        </svg>
    )
}

export default function PasswordField() {
    const [showPassword, setShowPassword] = useState(false)

    return (
        <div>
            <label htmlFor="password" className="fitora-label block">
                Password
            </label>

            <div className="relative mt-2">
                <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    className="fitora-input block w-full pr-11 text-sm"
                    placeholder="••••••••"
                />

                <button
                    type="button"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute right-0 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-[#BFA06A] transition hover:bg-[rgba(191,160,106,0.08)] hover:text-[#FFFCF6] focus:outline-none focus:ring-1 focus:ring-[#BFA06A]/50"
                >
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
            </div>
        </div>
    )
}