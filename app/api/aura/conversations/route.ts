import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { AURA_MODES } from '@/lib/aura/constants'

export async function GET() {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { data, error } = await supabase
      .from('aura_conversations')
      .select('id, title, mode, summary, created_at, updated_at')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false })
      .limit(50)

    if (error) {
      console.error('Aura conversations fetch error:', error.message)
      return NextResponse.json({ error: 'Failed to fetch conversations' }, { status: 500 })
    }

    return NextResponse.json({ conversations: data })
  } catch (err) {
    console.error('Aura conversations error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(req: Request) {
  try {
    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    let title = 'New Aura Chat'
    let mode = 'stylist'

    try {
      const body = await req.json()
      if (body.title && typeof body.title === 'string') {
        const trimmed = body.title.slice(0, 200).trim()
        if (trimmed) {
          title = trimmed
        }
      }
      if (body.mode && typeof body.mode === 'string') {
        if (AURA_MODES.some((m) => m.key === body.mode)) {
          mode = body.mode
        }
      }
    } catch {
      // Empty body is fine — use defaults
    }

    const { data, error } = await supabase
      .from('aura_conversations')
      .insert({
        user_id: user.id,
        title,
        mode,
      })
      .select()
      .single()

    if (error) {
      console.error('Aura conversation create error:', error.message)
      return NextResponse.json({ error: 'Failed to create conversation' }, { status: 500 })
    }

    return NextResponse.json({ conversation: data }, { status: 201 })
  } catch (err) {
    console.error('Aura conversation create error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
