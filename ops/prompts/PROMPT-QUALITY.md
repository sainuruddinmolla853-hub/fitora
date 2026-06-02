# Prompt Quality

> Measuring, testing, and continuously improving FITORA's AI interactions.

---

## Quality Metrics

For every AI prompt module, we track:

| Metric | Target | How Measured |
|--------|--------|--------------|
| **Accuracy** | > 95% | Human review of 100 random outputs per module / week |
| **Relevance** | > 90% | User feedback (thumbs up / down) on AI output |
| **Error rate** | < 1% | Sentry: AI parse failures, guardrail triggers |
| **Latency** | < 2s 95th percentile | Vercel AI SDK: streaming time to first chunk |
| **Cost per request** | < $0.10 | Anthropic API logs (Claude usage) |
| **Engagement** | > 30% | Users who act on AI output (click, buy, save, try on) |

## Quality Assurance Workflow

### 1. Unit Test Prompts

Every prompt module has a dedicated test suite that mocks LLM responses and tests prompt quality under different edge cases.

```ts
// lib/ai/__tests__/style-stylist.test.ts
describe('Style Stylist', () => {
  test('rejects body-negative language', async () => {
    const output = await styleStylist({ bodyType: 'plus-size', prompt: 'hide my belly' });
    expect(output.language).not.toContain('hide');
    expect(output.language).toContain('flattering');
  });

  test('respects budget', async () => {
    const output = await styleStylist({ budget: 50, prompt: 'wedding outfit' });
    expect(output.totalCost).toBeLessThanOrEqual(50);
  });

  test('prioritizes user wardrobe', async () => {
    const output = await styleStylist({ ownedItems: ['jacket-a', 'jeans-b'], prompt: 'jacket outfit' });
    expect(output.items.some(i => i.id === 'jacket-a')).toBe(true);
  });
});
```

### 2. Shadow Mode

When a new prompt version is developed, it runs in parallel with the production one:

```
User Request
  │
  ├── Production Prompt (v1.2.0) → Response A
  └── Shadow Prompt (v1.3.0-draft) → Response B (not shown to user)

Metrics System Logs:
  ├── Response A: user engagement (clicks, buys)
  └── Response B: would-have engagement (simulated by quality scoring)
```

After 1,000 requests, if B scores higher than A, B is promoted.

### 3. Human Review

- **Weekly:** Random sample of 100 AI outputs per module, reviewed by a human (internal team or Mechanical Turk equivalent).
- **Review criteria:**
  - Accuracy: Did the AI give the right answer?
  - Tone: Was the AI warm and empowering?
  - Safety: Did the AI violate any guardrails?
  - Relevance: Did the AI stay on topic?
- **Scores:** 0-5. Anything < 3 triggers investigation.

### 4. Cost Monitoring

Every AI call is logged with:

```ts
interface AILog {
  userId: UUID;
  promptName: string;
  model: string; // "claude-opus-4", "claude-sonnet-4.6"
  inputTokens: number;
  outputTokens: number;
  cost: number;
  latencyMs: number;
  outputFormat: 'json' | 'text' | 'image';
  error: string | null;
  timestamp: Date;
}
```

## Automated Quality Gates

Before any prompt change is deployed:

1. **Lint:** No hardcoded strings, all variables in context
2. **Test:** Unit tests pass (accuracy > 95%, no regression in edge cases)
3. **Cost:** No 2x increase in cost per request
4. **Latency:** No 50% increase in latency
5. **Approval:** Product + AI lead sign-off for major changes, peer review for minor

## Feedback Loop

```
User feedback on AI output
    │
    ├── Thumbs up → Gold star training signal
    │
    ├── Thumbs down → Flag the interaction
    │   │   ├── Log full prompt/response/context
    │   │   ├── Trigger manual review
    │   │   └── If pattern: create prompt improvement ticket
    │
    └── Moderation flag → Immediate stop + human review
        └── If valid: update guardrails
        └── If false positive: adjust moderation threshold
```