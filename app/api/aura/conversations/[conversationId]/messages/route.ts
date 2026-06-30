import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'

/**
 * GET /api/aura/conversations/[conversationId]/messages
 * Returns messages for a specific conversation, only if the user owns it.
 */
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ conversationId: string }> }
) {
  try {
    const { conversationId } = await params

    if (!conversationId) {
      return NextResponse.json({ error: 'Missing conversation ID' }, { status: 400 })
    }

    const supabase = await createClient()
    const { data: { user }, error: authError } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Verify ownership — RLS enforces this at the DB level too,
    // but we check explicitly to return a clear 404.
    const { data: conversation, error: convError } = await supabase
      .from('aura_conversations')
      .select('id')
      .eq('id', conversationId)
      .eq('user_id', user.id)
      .maybeSingle()

    if (convError || !conversation) {
      return NextResponse.json({ error: 'Conversation not found' }, { status: 404 })
    }

    const { data: messages, error: msgError } = await supabase
      .from('aura_messages')
      .select('id, role, content, metadata, created_at')
      .eq('conversation_id', conversationId)
      .eq('user_id', user.id)
      .order('created_at', { ascending: true })

    if (msgError) {
      console.error('Aura messages fetch error:', msgError.message)
      return NextResponse.json({ error: 'Failed to fetch messages' }, { status: 500 })
    }

    return NextResponse.json({ messages })
  } catch (err) {
    console.error('Aura messages error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
