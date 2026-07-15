// ─────────────────────────────────────────────────────────────────────
// FITORA Aura Hub — Utility Helpers
// ─────────────────────────────────────────────────────────────────────

/**
 * Common filler prefixes that should be stripped when generating a
 * conversation title from the user's first message.
 * Ordered longest-first so greedy matching works correctly.
 */
const FILLER_PREFIXES = [
  'can you help me',
  'i would like to',
  'could you help me',
  'i want to',
  'i need to',
  'help me to',
  'please help me',
  'can you',
  'could you',
  'help me',
  'i need',
  'i want',
  'please',
]

/**
 * Generates a short, clean conversation title from the user's first message.
 *
 * Rules:
 * - 3 to 7 words preferred.
 * - No quotes, no emoji, no excessive punctuation.
 * - Title Case capitalization.
 * - Fallback: "New Aura Conversation"
 *
 * @example
 * generateConversationTitle("I need an outfit for a first impression.")
 * // → "Outfit for First Impression"
 *
 * generateConversationTitle("help me improve my style")
 * // → "Improve My Style"
 */
export function generateConversationTitle(firstMessage: string): string {
  // 1. Normalize whitespace and strip line breaks
  let text = firstMessage
    .replace(/[\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (!text) return 'New Aura Conversation'

  // 2. Remove emoji (surrogate pairs + common emoji ranges)
  text = text.replace(
    /[\u{1F600}-\u{1F9FF}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{FE00}-\u{FE0F}\u{1FA00}-\u{1FAFF}]/gu,
    ''
  ).trim()

  // 3. Remove quotes and excessive punctuation (keep hyphens/apostrophes within words)
  text = text.replace(/["""''`]/g, '')
  text = text.replace(/[?!.,:;…]+$/g, '') // trailing punctuation
  text = text.replace(/[?!.,:;…]{2,}/g, ' ') // repeated punctuation mid-string
  text = text.trim()

  if (!text) return 'New Aura Conversation'

  // 4. Strip filler prefixes (case-insensitive)
  const lower = text.toLowerCase()
  for (const prefix of FILLER_PREFIXES) {
    if (lower.startsWith(prefix)) {
      text = text.slice(prefix.length).trim()
      break
    }
  }

  if (!text) return 'New Aura Conversation'

  // 5. Split into words, clamp to 7
  const words = text.split(/\s+/).slice(0, 7)

  // 6. Title Case — capitalize first letter of each word (skip small words unless first)
  const SMALL_WORDS = new Set(['a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by'])

  const titled = words.map((word, idx) => {
    const lw = word.toLowerCase()
    if (idx > 0 && SMALL_WORDS.has(lw)) return lw
    return lw.charAt(0).toUpperCase() + lw.slice(1)
  })

  const result = titled.join(' ')

  // 7. Fallback if result is too short (less than 2 chars)
  if (result.length < 2) return 'New Aura Conversation'

  return result
}
