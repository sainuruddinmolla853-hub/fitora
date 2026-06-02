# Camera Intelligence

> Point. Learn. Style. Real-time fashion intelligence from your camera.

---

## Overview

Camera Intelligence enables real-time fashion insights from the user's device camera. Users can point their camera at their wardrobe, a store rack, or a person to get instant style analysis, comparisons, and "try-on" previews using AR.

## User Story

> "I see someone wearing a jacket on the street. I want to know what style it is, where to buy it, and how to style it."

## Architecture

### User Input

- **Camera feed:** Live stream from mobile/web camera
- **Static image:** User takes a photo

### AI Pipeline

1. **Frame Capture**
   - Web: Media Capture API / WebRTC
   - Mobile: Native camera (iOS / Android)
   - Frames sent to processing every 500ms (configurable)

2. **Object Detection / Classification**
   - Model: **Google Gemini Vision** (or **Faster R-CNN** for fashion-specific detection)
   - Detects clothing items in frame
   - Classifies type, color, pattern, fabric, style

3. **Style Recognition**
   - AI identifies the item's style (smart-casual, street, gothic, etc.)
   - AI estimates likely price range ($-$$$)

4. **Similar Product Matching**
   - Vector search: image embedding → find similar items in catalog
   - Semantic search: style description → product features

5. **Contextual Styling Advice (Optional)**
   - "This bomber jacket ($89) is trending. Try pairing with:"
   - 1. [grey cropped trousers, $45]
   - 2. [white tee, $15]
   - 3. [high-top sneakers, $120]
   - **CTA:** [Try it on me] [Save to wishlist] [Buy now]

6. **User Action**
   - User taps on any suggested item
   - App transitions to Try-On or Product Detail view

## Real-Time Flow

```
Camera Feed
    │
    ├── Frame capture (500ms intervals)
    │
    ├── Object Detection ← Gemini Vision Realtime API
    │   ├── Item: "Barn Jacket"
    │   ├── Style: "Contemporary Outdoors / Workwear"
    │   └── Color: "Olive / Earth Tones"
    │
    ├── Similarity Search → Vercel AI SDK (embed last frame)
    │   └── Result: 5 similar items, starting at $49
    │
    └── Display overlay on camera feed (AR-style)
        ├── Bounding box around detected item with label
        ├── Price range of identified style
        └── Tap to see options
```

## Data Model

```ts
interface CameraAnalysis {
  id: UUID;
  userId: UUID;
  frameImageUrl: string; // processed frame
  detectedItems: DetectedItem[];
  similarProducts: ProductRecommendation[];
  timestamp: Date;
  deviceType: 'web' | 'ios' | 'android';
  isLiveMode: boolean;
}

interface DetectedItem {
  id: UUID;
  itemType: 'jacket' | 'shirt' | 'pants' | 'shoes' | 'dress' | 'accessory';
  styleTags: string[];
  estimatedPrice: { min: number; max: number; currency: string };
  boundingBox: { x: number; y: number; width: number; height: number };
  isIdentified: boolean; // true = matched to product, false = generic description
}
```

## Guardrails

- **Privacy:** Camera feed is processed live. No frames are stored on the server longer than the current session. User photos are only saved if explicitly requested.
- **Permission:** Camera access must be explicitly granted per session. User prompted each time they launch camera mode.
- **Face blur/omit:** If a person is detected, their face is blurred in the server frame. AI analyzes clothing only, never people.
- **Accuracy:** AI has a confidence threshold. If unsure, it says "Hmm, this looks like a bomber jacket. Is that right?" instead of "This is a bomber jacket." (User confirmation/correction loop)
- **Battery/Performance:** Frame rate drops to 2fps on low battery or 3G connection for performance.

## Future State

- **AR Try-On:** User holds phone, AI overlays the product on the user's body in real-time. Frames sent to Runway for AR rendering.
- **Voice + Camera combo:** "Hey FITORA, should I buy these boots?" → AI analyzes boots in camera feed.
- **Social AR:** Users can share their "styled" camera feed with the community.