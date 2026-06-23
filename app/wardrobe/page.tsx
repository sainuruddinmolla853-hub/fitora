import { createClient } from '@/lib/supabase/server'
import { WardrobeUploadForm } from './upload-form'
import { redirect } from 'next/navigation'
import AppNav from '@/components/layout/AppNav'
import Link from 'next/link'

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

  const { data: profile } = await supabase
    .from('profiles')
    .select('is_onboarded')
    .eq('id', user.id)
    .single()

  if (!profile?.is_onboarded) {
    redirect('/onboarding')
  }

  // Fetch Wardrobe Items
  const { data: items, error } = await supabase
    .from('wardrobe_items')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  const itemsWithUrls = await Promise.all((items ?? []).map(async (item: { id?: string; image_url?: string; item_name?: string; name?: string; category?: string; color?: string; material?: string; [key: string]: unknown }) => {
    let publicUrl = null
    if (item.image_url) {
      const { data, error } = await supabase.storage.from('wardrobe-uploads').createSignedUrl(item.image_url, 3600)
      if (!error && data) {
        publicUrl = data.signedUrl
      }
    }

    return {
      ...item,
      public_url: publicUrl,
      display_name: item.item_name ?? item.name ?? 'Unknown Garment',
      display_category: item.category ?? 'unknown',
      display_color: item.color ?? 'unknown',
      display_material: item.material ?? 'unknown',
    }
  }))

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-stone-950">
      <AppNav />
      <div className="p-6 md:p-12 max-w-6xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tight text-stone-900 dark:text-stone-50 font-serif">
              Wardrobe Intelligence
            </h1>
            <p className="text-lg text-stone-600 dark:text-stone-400 max-w-xl">
              Upload the pieces you own so Aura can learn your real style.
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
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-stone-900 dark:text-stone-100">Your Closet ({itemsWithUrls.length})</h2>
          </div>
          
          {itemsWithUrls.length === 0 ? (
            <div className="p-12 text-center border-2 border-dashed border-stone-200 dark:border-stone-800 rounded-2xl">
              <h3 className="text-lg font-medium text-stone-900 dark:text-stone-100 mb-2">Build Your First Wardrobe Signal</h3>
              <p className="text-stone-500 dark:text-stone-400">Upload one piece so Aura can start learning your personal style.</p>
            </div>
          ) : (
            <>
              <div className="mb-8 p-6 bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-lg font-medium text-stone-900 dark:text-stone-100">Your closet is ready</h3>
                  <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">Now see how it can shape a complete look. Try your uploaded pieces inside FITORA’s style flow.</p>
                </div>
                <Link href="/tryon" className="whitespace-nowrap px-6 py-3 bg-stone-900 dark:bg-stone-100 text-stone-50 dark:text-stone-900 font-medium rounded-lg hover:bg-stone-800 dark:hover:bg-stone-200 transition shadow-sm">
                  Try Your Look
                </Link>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {itemsWithUrls.map((item) => (
                  <div key={item.id ?? item.image_url ?? item.display_name} className="group flex flex-col bg-white dark:bg-stone-900 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 shadow-sm hover:shadow-md transition-shadow">
                    <div className="aspect-square bg-stone-100 dark:bg-stone-800 relative">
                      {item.public_url ? (
                        <img src={item.public_url} alt={item.display_name} className="absolute inset-0 w-full h-full object-cover" />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center text-stone-400">
                          Image unavailable
                        </div>
                      )}
                    </div>
                    <div className="p-4 space-y-1 flex-1 flex flex-col">
                      <h3 className="font-medium text-stone-900 dark:text-stone-100 truncate" title={item.display_name}>
                        {item.display_name}
                      </h3>
                      <p className="text-xs text-stone-500 capitalize truncate">
                        {item.display_color} • {item.display_material}
                      </p>
                      <div className="flex gap-2 pt-2 pb-4">
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 capitalize">
                          {item.display_category}
                        </span>
                      </div>
                      <div className="mt-auto pt-2 border-t border-stone-100 dark:border-stone-800">
                        <Link href="/tryon" className="block w-full text-center px-4 py-2 bg-stone-50 dark:bg-stone-800/50 hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-900 dark:text-stone-100 text-sm font-medium rounded transition">
                          Style This Item
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>

      </div>
    </div>
  )
}
