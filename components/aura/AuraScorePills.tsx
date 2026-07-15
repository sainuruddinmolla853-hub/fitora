'use client'

/**
 * AuraScorePills — Strict whitelist enforcement for display metrics.
 *
 * Only renders deterministically calculated scores with allowed labels.
 * Rejects model-generated metrics like Logic, Correction, Signal, Factor, execution.
 * When no valid metrics exist, renders nothing.
 */

// ─── Whitelist of allowed metric labels ──────────────────────────

const ALLOWED_LABELS = new Set([
  'overall',
  'overall match',
  'occasion',
  'occasion match',
  'color',
  'color harmony',
  'silhouette',
  'silhouette balance',
  'confidence',
  'confidence alignment',
  'climate',
  'climate comfort',
  'wardrobe reuse',
  'fashion risk',
  'fashion risk alignment',
]);

// ─── Forbidden labels — explicit blocklist ───────────────────────

const FORBIDDEN_LABELS = new Set([
  'logic',
  'correction',
  'signal',
  'factor',
  'execution',
  'quality',
  'impact',
]);

export function AuraScorePills({ lines }: { lines: string[] }) {
  // Parse lines like "- Overall: 91/100" or "- Overall Match: 91/100"
  const parseScore = (line: string) => {
    const match = line.match(/-?\s*([A-Za-z\s]+):\s*(\d+)\/100/i);
    if (match) {
      const label = match[1].trim();
      const value = parseInt(match[2], 10);
      const lowerLabel = label.toLowerCase();

      // Reject forbidden labels
      if (FORBIDDEN_LABELS.has(lowerLabel)) return null;

      // Only allow whitelisted labels
      if (!ALLOWED_LABELS.has(lowerLabel)) return null;

      return { label, value };
    }
    return null;
  };

  const scores = lines.map(parseScore).filter(Boolean) as { label: string; value: number }[];

  // When no valid deterministic scores exist, render nothing
  if (scores.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2 mt-2 mb-4">
      {scores.map((s, idx) => (
        <div
          key={idx}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{
            background: 'rgba(255, 255, 255, 0.04)',
            border: '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.62rem',
              fontWeight: 500,
              color: 'rgba(255, 255, 255, 0.5)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            {s.label}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-montserrat), sans-serif',
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'rgba(255, 255, 255, 0.85)',
            }}
          >
            {s.value}
          </span>
        </div>
      ))}
    </div>
  );
}
