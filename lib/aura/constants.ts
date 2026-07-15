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
    { text: 'What should I wear for a first impression?', mode: 'stylist' },
    { text: 'Build an outfit from my wardrobe', mode: 'stylist' },
    { text: 'Make my style look more premium', mode: 'stylist' },
  ],
  wardrobe: [
    { text: 'Find the biggest gap in my wardrobe', mode: 'wardrobe' },
    { text: 'Explain my StyleDNA', mode: 'wardrobe' },
    { text: 'Build an outfit from my wardrobe', mode: 'wardrobe' },
  ],
  planner: [
    { text: 'Plan outfits for the next seven days', mode: 'planner' },
    { text: 'Build my 30-day glow-up roadmap', mode: 'planner' },
    { text: 'Find the biggest gap in my wardrobe', mode: 'planner' },
  ],
  confidence: [
    { text: 'Explain my StyleDNA', mode: 'confidence' },
    { text: 'Help me look mature and premium', mode: 'confidence' },
    { text: 'Improve my first impression style', mode: 'confidence' },
  ],
  camera: [
    { text: 'Camera analysis coming next', mode: 'camera' },
  ],
}

export const AURA_CAPABILITIES: AuraCapability[] = [
  { label: 'Stylist', status: 'active' },
  { label: 'Wardrobe Brain', status: 'active' },
  { label: 'Goal Planner', status: 'active' },
  { label: 'Camera Assistant', status: 'coming-next' },
  { label: 'Voice Assistant', status: 'coming-next' },
]
