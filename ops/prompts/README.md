# Prompt Engineering System

> Where AI magic starts. Every prompt used by FITORA is versioned, tested, and documented here.

---

## Philosophy

Prompts are code. They are versioned, reviewed, tested, and deployed. A prompt change can fundamentally alter the user experience, so we treat them like schema changes: carefully, deliberately, and with rollback plans.

## Structure

```
ops/prompts/
├── README.md              # This file
├── PROMPT-TEMPLATES.md    # The living library of every prompt
├── PROMPT-VERSIONING.md   # How to version and deploy prompts
├── CONTEXT-MANAGEMENT.md  # How context is built, cached, and passed
└── PROMPT-QUALITY.md      # How to measure and improve prompt performance
```

## The Prompt Library

All prompts are stored as markdown files in source code (`lib/ai/prompts/`) and documented here for version history. The canonical list:

| Prompt | AI Module | Purpose |
|--------|-----------|---------|
| `outfit-styling.md` | Style Stylist | Generate outfit recommendations |
| `try-on-generation.md` | Try-On | Generate try-on images |
| `glow-up-analysis.md` | Glow-Up | Analyze and improve style |
| `voice-conversational.md` | Voice | Handle voice shopping |
| `camera-intelligence.md` | Camera | Analyze camera feed |
| `chat-system.md` | Chat | General fashion Q&A |
| `seller-listing-optimizer.md` | Seller | Optimize product listings |
| `recommendation-ranking.md` | Recommendations | Score and rank products |
| `style-dna-extraction.md` | StyleDNA | Extract StyleDNA from images/inputs |
| `guardrail-check.md` | All | Validate AI output safety |
| `context-builder.md` | All | How context is assembled |

## Prompt Template Structure

Every prompt follows this 5-part structure:

```markdown
# [Prompt Name] v[x.y.z]

## 1. Role & Persona

You are an expert [role]. Your personality is [description]. You are speaking to [audience].

## 2. Objective

[What the AI needs to do in one sentence.]

## 3. Context

[Dynamic context that changes per user interaction.]

## 4. Instructions

[Detailed step-by-step instructions.]

## 5. Output Format

[How the response must be structured. Includes Zod schema.]
```

## Versioning

See [`PROMPT-VERSIONING.md`](PROMPT-VERSIONING.md) for the full spec.

**Format: `MAJOR.MINOR.PATCH`**

- **Major:** Breaking change to the AI's behavior or output schema.
- **Minor:** New features or behavior, but backward compatible.
- **Patch:** Fix, clarification, or tonality tweak.

## Context Management

See [`CONTEXT-MANAGEMENT.md`](CONTEXT-MANAGEMENT.md) for how user context is assembled, compressed for long sessions, and cached for performance.

## Quality

See [`PROMPT-QUALITY.md`](PROMPT-QUALITY.md) for how we measure prompt effectiveness, run A/B tests, and continuously improve.