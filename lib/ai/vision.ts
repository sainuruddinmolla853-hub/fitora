import { generateObject } from 'ai';
import { openai } from '@ai-sdk/openai';
import { z } from 'zod';

/**
 * Fashion Knowledge Graph - Vision Ingestion
 * 
 * CTO ARCHITECTURE NOTE:
 * This uses GPT-4o Vision to extract structured JSON from raw user uploads.
 * This structured data is the foundation of our Wardrobe Intelligence and Fashion Knowledge Graph.
 * 
 * SCALABILITY: In Phase 3 (1M users), this will become our highest non-try-on cost. 
 * We will need to swap this to `gemini-1.5-flash-vision` or a self-hosted LLaVA model to drop 
 * inference costs from $0.01/image to $0.0001/image. We encapsulate this logic here so the swap is a 1-line change.
 */

export const WardrobeItemSchema = z.object({
  name: z.string().describe("A short, descriptive name for the item (e.g., 'Navy Wool Peacoat')"),
  category: z.string().describe("Top level category: 'top', 'bottom', 'outerwear', 'dress', 'shoes', 'accessory'"),
  subcategory: z.string().describe("Specific type: 't-shirt', 'jeans', 'blazer', 'sneakers'"),
  color: z.string().describe("Dominant color"),
  material: z.string().describe("Likely fabric/material: 'cotton', 'denim', 'leather', 'wool', 'synthetic', 'blend'"),
  style: z.array(z.string()).describe("Array of style tags: 'casual', 'formal', 'streetwear', 'vintage', 'athletic'"),
  season: z.array(z.string()).describe("Array of appropriate seasons: 'spring', 'summer', 'fall', 'winter'"),
  fit: z.string().describe("Likely fit: 'slim', 'regular', 'oversized', 'tailored'"),
  size: z.string().optional().describe("Size if clearly visible on a tag, otherwise null"),
  brand: z.string().optional().describe("Brand name if clearly visible, otherwise null"),
});

export type ExtractedWardrobeData = z.infer<typeof WardrobeItemSchema>;

export async function extractWardrobeIntelligence(base64Image: string): Promise<ExtractedWardrobeData> {
  const { object } = await generateObject({
    model: openai('gpt-4o-2024-08-06'),
    schema: WardrobeItemSchema,
    messages: [
      {
        role: 'system',
        content: `You are an elite fashion intelligence AI. Analyze the provided clothing item image. 
        Extract precise, structured metadata to build a digital wardrobe profile. 
        If a brand is not definitively visible, do not guess it. Be accurate with materials and fit based on visual drape and texture.`
      },
      {
        role: 'user',
        content: [
          { type: 'text', text: 'Analyze this garment:' },
          { type: 'image', image: base64Image }
        ]
      }
    ],
  });

  return object;
}
