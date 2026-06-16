import { z } from 'zod';

/**
 * Fashion Knowledge Graph - Vision Ingestion (Ollama Patch)
 * 
 * CTO ARCHITECTURE NOTE:
 * Swapped from OpenAI to local Ollama (qwen2.5vl:7b) to eliminate inference costs.
 * Wardrobe Intelligence is now fully local for privacy and cost-efficiency.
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
  size: z.string().optional().nullable().describe("Size if clearly visible on a tag, otherwise null"),
  brand: z.string().optional().nullable().describe("Brand name if clearly visible, otherwise null"),
});

export type ExtractedWardrobeData = z.infer<typeof WardrobeItemSchema>;

export async function extractWardrobeIntelligence(base64Image: string): Promise<ExtractedWardrobeData> {
  // Strip data URI prefix if present (Ollama expects raw base64)
  const base64Data = base64Image.includes(',') ? base64Image.split(',')[1] : base64Image;

  const prompt = `You are an elite fashion intelligence AI. Analyze the provided clothing item image. 
Extract precise, structured metadata to build a digital wardrobe profile. 
If a brand is not definitively visible, do not guess it. Be accurate with materials and fit based on visual drape and texture.
Return only valid JSON matching this schema:
{
  "name": "short descriptive name",
  "category": "top|bottom|outerwear|dress|shoes|accessory",
  "subcategory": "specific type",
  "color": "dominant color",
  "material": "fabric",
  "style": ["tag1", "tag2"],
  "season": ["season1", "season2"],
  "fit": "fit description",
  "size": "size if visible or null",
  "brand": "brand if visible or null"
}`;

  const response = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "qwen2.5vl:7b",
      prompt: prompt,
      images: [base64Data],
      stream: false,
      format: "json"
    }),
  });

  if (!response.ok) {
    throw new Error(`Ollama API error: ${response.statusText}`);
  }

  const result = await response.json();
  
  try {
    const parsedResponse = JSON.parse(result.response);
    
    // Validate and sanitize with Zod
    const validated = WardrobeItemSchema.safeParse(parsedResponse);

    if (!validated.success) {
      console.warn('Ollama response validation failed, using partial data:', validated.error);
      return {
        name: parsedResponse.name || "Unknown Garment",
        category: parsedResponse.category || "unknown",
        subcategory: parsedResponse.subcategory || "unknown",
        color: parsedResponse.color || "unknown",
        material: parsedResponse.material || "unknown",
        style: Array.isArray(parsedResponse.style) ? parsedResponse.style : ["needs-analysis"],
        season: Array.isArray(parsedResponse.season) ? parsedResponse.season : [],
        fit: parsedResponse.fit || "unknown",
        size: parsedResponse.size || undefined,
        brand: parsedResponse.brand || undefined,
      };
    }

    return validated.data as ExtractedWardrobeData;
  } catch (parseError) {
    console.error('Failed to parse Ollama JSON response:', parseError);
    throw new Error('Invalid AI response format');
  }
}
