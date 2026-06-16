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
    <form action={handleAction} className="w-full max-w-md">
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-stone-300 to-stone-400 dark:from-stone-700 dark:to-stone-800 rounded-2xl blur opacity-30 group-hover:opacity-100 transition duration-500"></div>
        <div className="relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-stone-300 dark:border-stone-700 rounded-2xl bg-stone-50 dark:bg-stone-900 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors cursor-pointer overflow-hidden">
          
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
          
          <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
            {isUploading ? (
              <>
                <Loader2 className="w-10 h-10 text-stone-900 dark:text-stone-100 animate-spin mb-3" />
                <p className="text-sm text-stone-600 dark:text-stone-400 font-medium">AURA is analyzing your garment...</p>
                <p className="text-xs text-stone-500 mt-1">Extracting fabric, color, and fit data.</p>
              </>
            ) : (
              <>
                <UploadCloud className="w-10 h-10 text-stone-400 mb-3 group-hover:text-stone-600 dark:group-hover:text-stone-300 transition-colors" />
                <p className="mb-2 text-sm text-stone-600 dark:text-stone-400 font-medium">
                  <span className="font-semibold text-stone-900 dark:text-stone-100">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-stone-500">SVG, PNG, JPG or WEBP (MAX. 5MB)</p>
              </>
            )}
          </div>
        </div>
      </div>
      
      {error && (
        <div className="mt-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/30 text-red-600 dark:text-red-400 text-sm">
          {error}
        </div>
      )}
    </form>
  )
}
