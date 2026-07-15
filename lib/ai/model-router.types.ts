// ─────────────────────────────────────────────────────────────────────
// AURA Multi-Provider Model Router — Type Definitions
// ─────────────────────────────────────────────────────────────────────

import type { LanguageModel } from 'ai';

/** Unique identifier for each Aura provider slot. */
export type AuraProviderId =
  | 'google-primary'
  | 'google-lite'
  | 'nvidia-kimi'
  | 'nvidia-glm'
  | 'nvidia-deepseek'
  | 'openrouter-free';

/** Provider group for logging and header attribution. */
export type AuraProviderGroup = 'google' | 'nvidia' | 'openrouter';

/** A candidate model to attempt during sequential fallback. */
export type AuraModelCandidate = {
  /** Stable slot identifier. */
  id: AuraProviderId;
  /** Provider group for aggregation. */
  providerGroup: AuraProviderGroup;
  /** The actual model ID string sent to the provider API. */
  modelId: string;
  /** AI SDK LanguageModel instance for this candidate. */
  model: LanguageModel;
  /** Whether this candidate is enabled (API key + model ID present). */
  enabled: boolean;
  /** Whether this candidate supports AI SDK tool calling. */
  supportsTools: boolean;
  /** Execution priority (lower = tried first). */
  priority: number;
};

/** Returned on the first successful provider response. */
export type AuraModelSuccess = {
  text: string;
  providerId: AuraProviderId;
  providerGroup: AuraProviderGroup;
  modelId: string;
  elapsedMs: number;
};

/** Normalized failure categories for provider attempts. */
export type AuraProviderFailureCategory =
  | 'authentication'
  | 'rate_limit'
  | 'quota'
  | 'timeout'
  | 'model_unavailable'
  | 'unsupported_tools'
  | 'empty_response'
  | 'provider_error'
  | 'network_error'
  | 'unknown';

/** A normalized summary of one provider attempt failure (safe for logging). */
export type AuraProviderFailureSummary = {
  providerId: AuraProviderId;
  modelId: string;
  category: AuraProviderFailureCategory;
  statusCode: number | undefined;
  elapsedMs: number;
};

/** Input for the model router's generateAuraResponse function. */
export type AuraGenerateInput = {
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
  systemPrompt: string;
  tools: Record<string, unknown> | undefined;
};
