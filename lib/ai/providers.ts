// ─────────────────────────────────────────────────────────────────────
// AURA Multi-Provider Factory — Server-Only Provider Instances
// ─────────────────────────────────────────────────────────────────────
//
// This module creates AI SDK provider instances from environment
// variables. It runs exclusively on the server. API keys never
// leak to the client bundle.
// ─────────────────────────────────────────────────────────────────────

import { createGoogle } from '@ai-sdk/google';
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import type { AuraModelCandidate, AuraProviderId } from './model-router.types';

// ─── Env helpers ──────────────────────────────────────────────────

function envTrimmed(key: string): string | undefined {
  const val = process.env[key]?.trim();
  return val && val.length > 0 ? val : undefined;
}

// ─── Google Provider ──────────────────────────────────────────────

const googleApiKey = envTrimmed('GOOGLE_GENERATIVE_AI_API_KEY');

const googleProvider = googleApiKey
  ? createGoogle({ apiKey: googleApiKey })
  : null;

// ─── NVIDIA NIM Provider ─────────────────────────────────────────

const nvidiaApiKey = envTrimmed('NVIDIA_API_KEY');

const nvidiaProvider = nvidiaApiKey
  ? createOpenAICompatible({
      name: 'nvidia-nim',
      apiKey: nvidiaApiKey,
      baseURL:
        envTrimmed('NVIDIA_NIM_BASE_URL') ||
        'https://integrate.api.nvidia.com/v1',
    })
  : null;

// ─── OpenRouter Provider ─────────────────────────────────────────

const openRouterApiKey = envTrimmed('OPENROUTER_API_KEY');

function buildOpenRouterHeaders(): Record<string, string> {
  const headers: Record<string, string> = {};
  const siteUrl = envTrimmed('OPENROUTER_SITE_URL');
  const appName = envTrimmed('OPENROUTER_APP_NAME');

  if (siteUrl) headers['HTTP-Referer'] = siteUrl;
  if (appName) headers['X-Title'] = appName;
  else headers['X-Title'] = 'FITORA Aura';

  return headers;
}

const openRouterProvider = openRouterApiKey
  ? createOpenAICompatible({
      name: 'openrouter',
      apiKey: openRouterApiKey,
      baseURL:
        envTrimmed('OPENROUTER_BASE_URL') ||
        'https://openrouter.ai/api/v1',
      headers: buildOpenRouterHeaders(),
    })
  : null;

// ─── Candidate Builder ───────────────────────────────────────────

/**
 * Builds the ordered list of Aura model candidates.
 * Only enabled candidates (API key + model ID present) are included.
 * Returns them sorted by priority (lower = tried first).
 */
export function getAuraModelCandidates(): AuraModelCandidate[] {
  const googlePrimaryModel =
    envTrimmed('AURA_GOOGLE_PRIMARY_MODEL') || 'gemini-3.5-flash';
  const googleFallbackModel =
    envTrimmed('AURA_GOOGLE_FALLBACK_MODEL') || 'gemini-3.1-flash-lite';

  const nvidiaKimiModel = envTrimmed('NVIDIA_KIMI_MODEL');
  const nvidiaGlmModel = envTrimmed('NVIDIA_GLM_MODEL');
  const nvidiaDeepSeekModel = envTrimmed('NVIDIA_DEEPSEEK_MODEL');

  const openRouterModel =
    envTrimmed('AURA_OPENROUTER_MODEL') || 'openrouter/free';

  const candidates: AuraModelCandidate[] = [];

  // 1. Google Gemini primary
  if (googleProvider) {
    candidates.push({
      id: 'google-primary',
      providerGroup: 'google',
      modelId: googlePrimaryModel,
      model: googleProvider(googlePrimaryModel),
      enabled: true,
      supportsTools: true,
      priority: 1,
    });
  }

  // 2. Google Gemini lite fallback
  if (googleProvider) {
    candidates.push({
      id: 'google-lite',
      providerGroup: 'google',
      modelId: googleFallbackModel,
      model: googleProvider(googleFallbackModel),
      enabled: true,
      supportsTools: true,
      priority: 2,
    });
  }

  // 3. NVIDIA Kimi
  if (nvidiaProvider && nvidiaKimiModel) {
    candidates.push({
      id: 'nvidia-kimi',
      providerGroup: 'nvidia',
      modelId: nvidiaKimiModel,
      model: nvidiaProvider(nvidiaKimiModel),
      enabled: true,
      supportsTools: false,
      priority: 3,
    });
  }

  // 4. NVIDIA GLM
  if (nvidiaProvider && nvidiaGlmModel) {
    candidates.push({
      id: 'nvidia-glm',
      providerGroup: 'nvidia',
      modelId: nvidiaGlmModel,
      model: nvidiaProvider(nvidiaGlmModel),
      enabled: true,
      supportsTools: false,
      priority: 4,
    });
  }

  // 5. NVIDIA DeepSeek
  if (nvidiaProvider && nvidiaDeepSeekModel) {
    candidates.push({
      id: 'nvidia-deepseek',
      providerGroup: 'nvidia',
      modelId: nvidiaDeepSeekModel,
      model: nvidiaProvider(nvidiaDeepSeekModel),
      enabled: true,
      supportsTools: false,
      priority: 5,
    });
  }

  // 6. OpenRouter free router
  if (openRouterProvider) {
    candidates.push({
      id: 'openrouter-free',
      providerGroup: 'openrouter',
      modelId: openRouterModel,
      model: openRouterProvider(openRouterModel),
      enabled: true,
      supportsTools: false,
      priority: 6,
    });
  }

  return candidates.sort((a, b) => a.priority - b.priority);
}

// ─── Debug helpers ───────────────────────────────────────────────

/** Returns a safe summary of configured provider state (no secrets). */
export function getProviderConfigSummary(): Record<AuraProviderId, boolean> {
  return {
    'google-primary': !!googleApiKey,
    'google-lite': !!googleApiKey,
    'nvidia-kimi': !!(nvidiaApiKey && envTrimmed('NVIDIA_KIMI_MODEL')),
    'nvidia-glm': !!(nvidiaApiKey && envTrimmed('NVIDIA_GLM_MODEL')),
    'nvidia-deepseek': !!(nvidiaApiKey && envTrimmed('NVIDIA_DEEPSEEK_MODEL')),
    'openrouter-free': !!openRouterApiKey,
  };
}
