'use client'

import { useState } from 'react'
import { uploadToWardrobe } from './actions'
import { UploadCloud, Loader2 } from 'lucide-react'

export function WardrobeUploadForm() {
  const [isUploading, setIsUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleAction(formData: FormData) {
    setIsUploading(true)
    setError(null)
    
    const result = await uploadToWardrobe(formData)
    
    if (result?.error) {
      setError(result.error)
    }
    
    setIsUploading(false)
  }

  return (
    <form action={handleAction} className="w-full">
      <div className="relative group w-full">
        <div 
          className="relative flex flex-col items-center justify-center w-full h-64 overflow-hidden cursor-pointer transition-all duration-300 border border-dashed rounded-[1.5rem] bg-[rgba(255,252,246,0.035)] border-[rgba(191,160,106,0.28)] hover:bg-[rgba(255,252,246,0.05)] hover:border-[rgba(191,160,106,0.5)] shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
        >
          
          <input 
            type="file" 
            name="file" 
            accept="image/*"
            required
            aria-label="Upload garment image"
            title="Upload garment image"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            disabled={isUploading}
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                e.currentTarget.form?.requestSubmit()
              }
            }}
          />
          
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-6 relative z-0">
            {isUploading ? (
              <>
                <Loader2 className="w-10 h-10 animate-spin mb-4" style={{ color: 'var(--fitora-champagne)' }} />
                <p className="text-sm font-medium" style={{ color: 'var(--fitora-pearl)', letterSpacing: '0.02em' }}>
                  Aura is analyzing your garment...
                </p>
                <p className="text-xs mt-1.5" style={{ color: 'rgba(191,160,106,0.7)' }}>
                  Extracting color, category, and material context.
                </p>
              </>
            ) : (
              <>
                <div 
                  className="flex items-center justify-center mb-4 transition-transform duration-300 group-hover:-translate-y-1"
                  style={{
                    width: '3.5rem',
                    height: '3.5rem',
                    borderRadius: '50%',
                    background: 'rgba(191,160,106,0.08)',
                    border: '1px solid rgba(191,160,106,0.2)',
                  }}
                >
                  <UploadCloud className="w-6 h-6" style={{ color: 'var(--fitora-aged-gold)' }} />
                </div>
                <p className="mb-2 text-sm font-medium" style={{ color: 'var(--fitora-pearl)', letterSpacing: '0.02em' }}>
                  <span style={{ color: 'var(--fitora-champagne)' }}>Click to upload</span> or drag and drop
                </p>
                <p className="text-xs" style={{ color: 'rgba(255,252,246,0.4)', letterSpacing: '0.04em' }}>
                  SVG, PNG, JPG or WEBP (MAX. 5MB)
                </p>
              </>
            )}
          </div>
        </div>
      </div>
      
      {error && (
        <div 
          className="mt-4 p-4 rounded-xl text-sm flex items-start gap-3"
          style={{ 
            background: 'rgba(220, 38, 38, 0.05)', 
            border: '1px solid rgba(220, 38, 38, 0.2)',
            color: 'rgba(252, 165, 165, 0.9)'
          }}
        >
          <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span style={{ lineHeight: 1.5 }}>{error}</span>
        </div>
      )}
    </form>
  )
}
