// ─────────────────────────────────────────────────────────────────────
// AURA Multi-Provider Sequential Model Router
// ─────────────────────────────────────────────────────────────────────
//
// Tries model candidates one-by-one in priority order. Stops on the
// first valid response. Never calls providers in parallel.
//
// Uses generateText() instead of streamText() to guarantee clean
// fallback: the server waits for full completion before deciding
// whether to try the next provider.
// ─────────────────────────────────────────────────────────────────────

import { generateText, stepCountIs } from 'ai';
import type {
  AuraModelSuccess,
  AuraProviderFailureCategory,
  AuraProviderFailureSummary,
  AuraGenerateInput,
} from './model-router.types';
import { getAuraModelCandidates } from './providers';
import {
  AuraNoProvidersConfiguredError,
  AuraAllProvidersFailedError,
} from './errors';

// ─── Config helpers ──────────────────────────────────────────────

function parsePositiveInteger(value: string | undefined): number | undefined {
  if (!value) return undefined;
  const parsed = parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : undefined;
}

function isDebugRouting(): boolean {
  return process.env.AURA_DEBUG_PROVIDER_ROUTING === 'true';
}

function areToolsEnabled(): boolean {
  return process.env.AURA_ENABLE_TOOLS !== 'false';
}

// ─── Error classification ────────────────────────────────────────

/**
 * Normalizes an unknown error into a safe failure category.
 * Never leaks secrets, API keys, headers, or raw response bodies.
 */
function classifyError(error: unknown): {
  category: AuraProviderFailureCategory;
  statusCode: number | undefined;
} {
  if (error instanceof Error) {
    const name = error.name || '';
    const message = error.message || '';

    // Abort / timeout detection
    if (name === 'AbortError' || message.includes('abort')) {
      return { category: 'timeout', statusCode: undefined };
    }

    // AI SDK and fetch errors often carry statusCode or status
    const errRecord = error as unknown as Record<string, unknown>;
    const statusCode =
      (typeof errRecord['statusCode'] === 'number' ? errRecord['statusCode'] : undefined) ??
      (typeof errRecord['status'] === 'number' ? errRecord['status'] : undefined);

    if (typeof statusCode === 'number') {
      if (statusCode === 401 || statusCode === 403) {
        return { category: 'authentication', statusCode };
      }
      if (statusCode === 429) {
        // Distinguish rate_limit vs quota based on message hints
        if (message.toLowerCase().includes('quota')) {
          return { category: 'quota', statusCode };
        }
        return { category: 'rate_limit', statusCode };
      }
      if (statusCode === 404) {
        return { category: 'model_unavailable', statusCode };
      }
      if (statusCode === 408) {
        return { category: 'timeout', statusCode };
      }
      if (statusCode >= 500 && statusCode < 600) {
        return { category: 'provider_error', statusCode };
      }
    }

    // Tool-related failures
    if (
      message.includes('does not support tool') ||
      message.includes('tool_use') ||
      message.includes('tools are not supported') ||
      name === 'NoSuchToolError'
    ) {
      return { category: 'unsupported_tools', statusCode };
    }

    // Network-level failures
    if (
      name === 'TypeError' && message.includes('fetch') ||
      message.includes('ECONNREFUSED') ||
      message.includes('ENOTFOUND') ||
      message.includes('network')
    ) {
      return { category: 'network_error', statusCode: undefined };
    }

    return { category: 'unknown', statusCode };
  }

  return { category: 'unknown', statusCode: undefined };
}

// ─── Main router ─────────────────────────────────────────────────

/**
 * Generates an Aura response by trying model candidates sequentially.
 *
 * - Stops after the first valid, non-empty response.
 * - Falls back on auth failure, rate limit, timeout, server error, etc.
 * - Throws `AuraNoProvidersConfiguredError` if zero candidates exist.
 * - Throws `AuraAllProvidersFailedError` if every candidate fails.
 */
export async function generateAuraResponse(
  input: AuraGenerateInput
): Promise<AuraModelSuccess> {
  const candidates = getAuraModelCandidates();

  if (candidates.length === 0) {
    throw new AuraNoProvidersConfiguredError();
  }

  const timeoutMs =
    parsePositiveInteger(process.env.AURA_PROVIDER_TIMEOUT_MS) ?? 20_000;

  const maxOutputTokens =
    parsePositiveInteger(process.env.AURA_MAX_OUTPUT_TOKENS) ?? 1600;

  const toolsEnabled = areToolsEnabled();
  const debug = isDebugRouting();

  const failures: AuraProviderFailureSummary[] = [];

  for (const candidate of candidates) {
    const startTime = Date.now();

    // Determine whether to pass tools for this candidate
    const shouldUseTools =
      toolsEnabled &&
      candidate.supportsTools &&
      input.tools !== undefined;

    if (debug) {
      console.info('[Aura Router] Attempting provider', {
        providerId: candidate.id,
        modelId: candidate.modelId,
        supportsTools: candidate.supportsTools,
        willUseTools: shouldUseTools,
      });
    }

    // Set up abort controller for timeout
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const result = await generateText({
        model: candidate.model,
        system: input.systemPrompt,
        messages: input.messages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
        maxOutputTokens,
        abortSignal: controller.signal,
        stopWhen: stepCountIs(3),
        ...(shouldUseTools ? { tools: input.tools as Record<string, never> } : {}),
      });

      clearTimeout(timer);

      const elapsedMs = Date.now() - startTime;
      const text = result.text?.trim();

      // Validate non-empty response
      if (!text || text.length === 0) {
        const failure: AuraProviderFailureSummary = {
          providerId: candidate.id,
          modelId: candidate.modelId,
          category: 'empty_response',
          statusCode: undefined,
          elapsedMs,
        };
        failures.push(failure);

        console.warn('Aura provider attempt failed', {
          providerId: candidate.id,
          modelId: candidate.modelId,
          category: 'empty_response',
          elapsedMs,
        });

        continue;
      }

      // Success
      console.info('Aura provider selected', {
        providerId: candidate.id,
        modelId: candidate.modelId,
        elapsedMs,
      });

      return {
        text,
        providerId: candidate.id,
        providerGroup: candidate.providerGroup,
        modelId: candidate.modelId,
        elapsedMs,
      };
    } catch (error: unknown) {
      clearTimeout(timer);

      const elapsedMs = Date.now() - startTime;
      const { category, statusCode } = classifyError(error);

      const failure: AuraProviderFailureSummary = {
        providerId: candidate.id,
        modelId: candidate.modelId,
        category,
        statusCode,
        elapsedMs,
      };
      failures.push(failure);

      console.warn('Aura provider attempt failed', {
        providerId: candidate.id,
        modelId: candidate.modelId,
        category,
        statusCode,
        elapsedMs,
      });

      if (debug && error instanceof Error) {
        // In debug mode, log the error message (but never headers or keys)
        console.warn('[Aura Router Debug] Error message:', error.message);
      }

      // Continue to next candidate
      continue;
    }
  }

  // All candidates exhausted
  throw new AuraAllProvidersFailedError(failures);
}
