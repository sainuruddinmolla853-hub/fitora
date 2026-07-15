// ─────────────────────────────────────────────────────────────────────
// FITORA Aura — Live Capability State Model
//
// Truthful capability gating for Aura's real-time features.
// Controls remain visible regardless of availability, but session
// start is disabled when the backend capability does not exist.
//
// Set via environment variables:
//   NEXT_PUBLIC_AURA_VOICE_ENABLED=true|false
//   NEXT_PUBLIC_AURA_LIVE_VIDEO_ENABLED=true|false
//
// Only NEXT_PUBLIC_ prefixed vars reach the browser.
// API keys are never exposed through this configuration.
// ─────────────────────────────────────────────────────────────────────

export type AuraLiveCapabilities = {
  /** Whether Aura Voice (real-time audio conversation) is available. */
  voiceAvailable: boolean
  /** Whether Aura Live (real-time video fashion guidance) is available. */
  videoAvailable: boolean
  /** Whether photo attachment (wardrobe item, outfit, inspiration) is available. */
  photoAttachmentAvailable: boolean
}

/**
 * Reads live capability state from environment variables.
 * Defaults to false for voice and video (not yet implemented).
 * Photo attachment defaults to true (UI exists, backend pending).
 */
export function getAuraCapabilities(): AuraLiveCapabilities {
  return {
    voiceAvailable:
      process.env.NEXT_PUBLIC_AURA_VOICE_ENABLED === 'true',
    videoAvailable:
      process.env.NEXT_PUBLIC_AURA_LIVE_VIDEO_ENABLED === 'true',
    photoAttachmentAvailable: true,
  }
}

// ─────────────────────────────────────────────────────────────────────
// Future Aura Voice / Aura Live Architecture (documentation only)
//
// 1. User clicks Voice or Video button.
// 2. UI explains privacy terms and requests explicit permission.
// 3. Authenticated backend creates a short-lived Gemini Live
//    ephemeral token via server-side API call.
// 4. Standard API key never reaches the client.
// 5. Browser opens a stateful WebSocket Live session using the
//    ephemeral token.
// 6. Voice: sends audio frames to Gemini Live.
// 7. Video: sends compressed image frames at the supported
//    frame interval (e.g., 1–4 fps).
// 8. Session receives spoken Aura output and transcripts.
// 9. Secure server-side tools retrieve verified StyleDNA and
//    wardrobe context on behalf of the session.
// 10. Aura distinguishes observed (camera), estimated (AI inference),
//     and verified (wardrobe database) facts in responses.
// 11. Session end stops media tracks, closes WebSocket, and clears
//     temporary client-side buffers.
// 12. Persistent memory saves only approved transcript/decision
//     metadata to aura_messages.
//
// Do not implement this architecture until the Live API integration
// task is explicitly approved.
// ─────────────────────────────────────────────────────────────────────
