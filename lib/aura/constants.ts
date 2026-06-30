import type { AuraModeConfig, AuraSuggestedPrompt, AuraCapability, AuraMode } from './types'

// ─────────────────────────────────────────────────────────────────────
// FITORA Aura Hub — Constants
// ─────────────────────────────────────────────────────────────────────

export const AURA_MODES: AuraModeConfig[] = [
  {
    key: 'stylist',
    label: 'Aura Stylist',
    description: 'Daily outfits, color, fit, occasion advice',
    available: true,
  },
  {
    key: 'wardrobe',
    label: 'Wardrobe Brain',
    description: 'Build outfits from owned items',
    available: true,
  },
  {
    key: 'planner',
    label: 'Style Planner',
    description: '7-day and 30-day glow-up plans',
    available: true,
  },
  {
    key: 'confidence',
    label: 'Confidence Coach',
    description: 'Presence, polish, body-confidence styling',
    available: true,
  },
  {
    key: 'camera',
    label: 'Camera Assistant',
    description: 'Photo-based outfit analysis — coming next',
    available: false,
  },
]

export const SUGGESTED_PROMPTS: Record<AuraMode, AuraSuggestedPrompt[]> = {
  stylist: [
    { text: 'What should I wear today?', mode: 'stylist' },
    { text: 'Build me a premium casual look.', mode: 'stylist' },
    { text: 'What colors suit my StyleDNA?', mode: 'stylist' },
  ],
  wardrobe: [
    { text: 'Help me combine my wardrobe better.', mode: 'wardrobe' },
    { text: 'What items am I missing?', mode: 'wardrobe' },
    { text: 'Create 5 outfits from basics.', mode: 'wardrobe' },
  ],
  planner: [
    { text: 'Build my 7-day style upgrade plan.', mode: 'planner' },
    { text: 'Create a 30-day glow-up roadmap.', mode: 'planner' },
    { text: 'Plan outfits for this week.', mode: 'planner' },
  ],
  confidence: [
    { text: 'How can I look more confident?', mode: 'confidence' },
    { text: 'Make my style more mature and premium.', mode: 'confidence' },
    { text: 'Help me dress better for first impressions.', mode: 'confidence' },
  ],
  camera: [
    { text: 'Analyze this outfit soon.', mode: 'camera' },
    { text: 'Scan a garment soon.', mode: 'camera' },
    { text: 'Mall assistant coming next.', mode: 'camera' },
  ],
}

export const AURA_CAPABILITIES: AuraCapability[] = [
  { label: 'Stylist', status: 'active' },
  { label: 'Wardrobe Brain', status: 'active' },
  { label: 'Goal Planner', status: 'active' },
  { label: 'Camera Assistant', status: 'coming-next' },
  { label: 'Voice Assistant', status: 'coming-next' },
]
