import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';

/**
 * AURA AI Tools Dictionary
 * 
 * CTO ARCHITECTURE NOTE:
 * These tools define exactly what AURA can query from the database.
 * By using tools, we prevent prompt-stuffing, saving 90% on token costs,
 * while allowing AURA to dynamically explore the user's Fashion Knowledge Graph.
 * 
 * SECURITY: Every tool MUST instantiate a fresh `createServerClient` to guarantee
 * that the executed query is strictly scoped to the authenticated user's RLS policies.
 */

export const auraTools = {
  // Tool 1: Fetch User's Style DNA
  get_style_dna: {
    description: 'Fetch the user\'s StyleDNA (preferences, fit, archetype, risk tolerance) to understand their fashion identity. Use ONLY when body-shape, fit preference, fashion goals, or confidence personalization is highly relevant.',
    inputSchema: z.object({}), // No parameters needed, we infer user from auth session
    execute: async () => {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return { error: 'Unauthorized' };

      const { data } = await supabase
        .from('style_dna')
        .select('style_archetype, fit_preference, fashion_risk_score, modesty_level, climate_preference, body_shape, skin_tone, confidence_level, fashion_goals')
        .eq('user_id', user.id)
        .single();
        
      return data || { info: 'User has no StyleDNA configured yet. Proceed with general style logic and do not invent personalization.' };
    },
  },

  // Tool 2: Search Digital Wardrobe
  search_wardrobe: {
    description: 'Search the user\'s digital wardrobe to see what clothes they own. Use ONLY when the user explicitly asks to use owned clothes, asks if they own a suitable item, or requests a wardrobe gap analysis. Do not call this for general styling advice.',
    inputSchema: z.object({
      category: z.string().optional().describe('Filter by category (e.g., top, bottom, outerwear, shoes, accessory)'),
      color: z.string().optional().describe('Filter by color'),
      style: z.string().optional().describe('Filter by style tag (e.g., casual, formal)'),
      limit: z.number().optional().default(10).describe('Max items to return'),
    }),
    execute: async ({ category, color, style, limit }: { category?: string, color?: string, style?: string, limit: number }) => {
      const supabase = await createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return { error: 'Unauthorized' };

      let query = supabase.from('wardrobe_items').select('id, name, category, color, material, style, fit, season').eq('user_id', user.id);
      
      if (category) query = query.eq('category', category);
      if (color) query = query.ilike('color', `%${color}%`);
      if (style) query = query.contains('style', [style]); // assuming style is an array
      
      const { data } = await query.limit(limit);
      
      return data && data.length > 0 
        ? { items: data } 
        : { info: `No items found matching the criteria in the user's wardrobe. Do not invent owned items.` };
    },
  }
};
