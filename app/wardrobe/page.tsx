import { createClient } from '@/lib/supabase/server'
import { WardrobeUploadForm } from './upload-form'
import { redirect } from 'next/navigation'

/**
 * Wardrobe Intelligence UI
 * 
 * CTO NOTE: This is a hybrid Server/Client page. We fetch the digital closet securely
 * on the server, and pass the interactive upload zone to the client.
 */
export default async function WardrobePage() {
  const supabase = await createClient()
  
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) {
    redirect('/login')
  }

  // Fetch Wardrobe Items
  const { data: items, error } = await supabase
    .from('wardrobe_items')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950 p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 font-serif">
              Digital Wardrobe
            </h1>
            <p className="text-lg text-stone-600 dark:text-stone-400 max-w-xl">
              Upload your clothing. AURA will automatically extract the fabric, color, and style metadata to build your Fashion Knowledge Graph.
            </p>
          </div>
        </div>

        {/* Upload Zone */}
        <section className="py-8 border-b border-stone-200 dark:border-stone-800">
          <h2 className="text-xl font-semibold mb-6 text-stone-900 dark:text-stone-100">Add to Wardrobe</h2>
          <WardrobeUploadForm />
        </section>

        {/* Wardrobe Grid */}
        <section>
          <h2 className="text-xl font-semibold mb-6 text-stone-900 dark:text-stone-100">Your Closet ({items?.length || 0})</h2>
          
          {!items || items.length === 0 ? (
            <div className="p-12 text-center border-2 border-dashed border-stone-200 dark:border-stone-800 rounded-2xl">
              <p className="text-stone-500 dark:text-stone-400">Your wardrobe is empty. Upload your first item above.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {items.map((item) => (
                <div key={item.id} className="group flex flex-col bg-white dark:bg-stone-900 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-md transition-shadow">
                  <div className="aspect-square bg-stone-100 dark:bg-stone-800 relative">
                    {/* Placeholder for actual image since signed URLs are needed for private buckets */}
                    <div className="absolute inset-0 flex items-center justify-center text-stone-400">
                      [Image]
                    </div>
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="font-medium text-stone-900 dark:text-stone-100 truncate" title={item.name || 'Untitled'}>
                      {item.name || 'Untitled Garment'}
                    </h3>
                    <p className="text-xs text-stone-500 capitalize truncate">
                      {item.color} • {item.material}
                    </p>
                    <div className="flex gap-2 pt-2">
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 capitalize">
                        {item.category}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </div>
  )
}
