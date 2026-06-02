# Try-On Model

> AI-powered virtual try-on that makes shopping feel real.

---

## Overview

The Try-On Model allows users to visualize products on themselves before buying. Users upload a photo of themselves (or use their avatar), select a product (or a full outfit), and the AI generates a hyper-realistic image of them wearing it.

## User Story

> "I'm looking at this dress online. I want to see how it would look on me, but I'm 5'4". Let me try it on virtually."

## Architecture

### User Input

- **User photo:** Selfie or full-body photo (privacy-enabled)
- **Product(s):** Single item or multiple items for an outfit
- **Optional:** Body type data, style preferences, transformation intensity (0-100)

### AI Pipeline

1. **Image Upload & Validation**
   - Temporarily stored in Supabase Storage (private)
   - Content moderation passes for NSFW
   - Format: prefer WEBP with `next/image` optimization

2. **Context Preparation**
   - User's StyleDNA (color, style, body type if opted-in)
   - Product details: name, colors, fabric, style description
   - User's transformation preferences (slim-fit, regular, oversized)

3. **Prompt Building** (`prompts/try-on.md`)
   ```
   You are an expert fashion model AI. Generate a hyper-realistic image of the person
   in the provided photo wearing the described garment with the following constraints:
   - Maintain the person's face, skin tone, and body proportions exactly.
   - Only change the clothing as specified.
   - The style must be [style_dna match].
   - Fabric texture and drape must be realistic.
   ```

4. **Model Invocation**
   - **Runway Gen-2 / Gen-3** for video/photorealistic generation
   - **Blackbird.ai** (or similar fashion-specific model)
   - **Fallback:** Anthropic for text-based outfit descriptions if image gen fails

5. **Image Generation**
   - Model processes photo + prompt
   - Returns a generated image URL (or final image blob)

6. **Result Delivery**
   - Temporary URL for preview (behind auth)
   - User can save to `try_on_sessions` or discard
   - Analytics: `try_on.generated`, `try_on.saved`, `try_on.carted`

## Data Model

```ts
interface TryOnSession {
  id: UUID;
  userId: UUID;
  originalPhotoUrl: string; // user's uploaded photo (ephemeral)
  generatedImageUrl: string;
  productIds: UUID[]; // items tried on
  resultMetadata: {
    confidenceScore: number; // AI confidence
    bodyMapping: BodyMap; // where each garment sits
    styleDnaMatch: number;
  };
  isSaved: boolean;
  isShared: boolean;
  createdAt: Date;
}

interface BodyMap {
  // Coordinates/mesh mapping of garment overlay on the user's body
  // Used for AR try-on later if supported
}
```

## Guardrails

- **Privacy:** User photos are deleted after session (or after 24h, configurable) unless the user explicitly saves them.
- **Consent:** User must agree to photo processing before upload.
- **No body modification:** AI preserves body. Clothing might change, but body shape is unchanged unless user opts in to body modification.
- **Appropriate content:** Photo + results are moderated for safety.
- **Image quality:** Generated images have a max size (e.g., 1024×1024). Downscaled versions for fast preview.

## Edge Cases

- **Wrong item type:** User tries to put shoes on a head. AI rejects: "Shoes cannot be applied to this area. Would you like to see how these would look with your current outfit?"
- **Poor photo quality:** User uploads a low-quality photo. AI detects and offers to use their avatar instead.
- **Multiple items fail:** If any item is incompatible, the result still shows what works and flags what doesn't.