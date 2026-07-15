// ─────────────────────────────────────────────────────────────────────
// AURA Multi-Provider Router — Custom Errors
// ─────────────────────────────────────────────────────────────────────

import type { AuraProviderFailureSummary } from './model-router.types';

/**
 * Thrown when no provider has been configured (all API keys missing).
 */
export class AuraNoProvidersConfiguredError extends Error {
  override readonly name = 'AuraNoProvidersConfiguredError';

  constructor() {
    super('No Aura AI providers are configured. Set at least one provider API key.');
  }
}

/**
 * Thrown when every configured provider failed to produce a valid response.
 */
export class AuraAllProvidersFailedError extends Error {
  override readonly name = 'AuraAllProvidersFailedError';

  /** Safe summaries of each failure (no secrets, no raw errors). */
  readonly failures: ReadonlyArray<AuraProviderFailureSummary>;

  constructor(failures: AuraProviderFailureSummary[]) {
    super('All configured Aura AI providers failed to produce a valid response.');
    this.failures = Object.freeze([...failures]);
  }
}

/**
 * Thrown when the model produced a response that could not be validated
 * (e.g. empty text, pure whitespace).
 */
export class AuraInvalidModelResponseError extends Error {
  override readonly name = 'AuraInvalidModelResponseError';

  constructor(reason: string) {
    super(`Invalid model response: ${reason}`);
  }
}
