'use client'

/**
 * Unified recommendation surface for Aura responses.
 *
 * Parses ### headers into clean sections within ONE container
 * using subtle dividers — not separate floating cards.
 *
 * Strips raw markdown (bold markers, bullet prefixes) and renders
 * known garment labels (Upper, Lower, etc.) as styled React elements.
 */

// ─── Known garment labels ────────────────────────────────────────

const GARMENT_LABELS = new Set([
  'upper', 'lower', 'outer', 'outerwear', 'footwear',
  'accessories', 'fit', 'proportion', 'grooming',
  'fit / proportion', 'fit/proportion',
  'shoulder definition', 'tapered hem',
]);

// ─── Markdown stripping utilities ────────────────────────────────

/**
 * Strips **bold** markers from text and returns { label, value }
 * if the line matches a known label pattern like "**Upper:** value"
 * or "Upper: value".
 */
function parseGarmentLine(line: string): { label: string; value: string } | null {
  // Pattern: **Label:** value  or  **Label**: value
  const boldMatch = line.match(/^\*\*([^*]+)\*\*:?\s*(.*)/);
  if (boldMatch) {
    const label = boldMatch[1].trim();
    const value = boldMatch[2].trim();
    if (GARMENT_LABELS.has(label.toLowerCase())) {
      return { label, value };
    }
    // Unknown bold label — still strip the markdown
    return { label, value };
  }

  // Pattern: Label: value (plain text with colon)
  const plainMatch = line.match(/^([A-Za-z /]+):\s+(.*)/);
  if (plainMatch) {
    const label = plainMatch[1].trim();
    const value = plainMatch[2].trim();
    if (GARMENT_LABELS.has(label.toLowerCase())) {
      return { label, value };
    }
  }

  return null;
}

/**
 * Strips remaining markdown bold markers from any text.
 */
function stripBold(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, '$1');
}

/**
 * Strips bullet prefix (- or *) from a line.
 */
function stripBulletPrefix(line: string): string {
  return line.replace(/^[-*]\s+/, '');
}

// ─── Score section detection ─────────────────────────────────────

function isScoreSection(title: string): boolean {
  const lower = title.toLowerCase();
  return lower.includes('match') || lower.includes('score') || lower.includes('estimated');
}

// ─── Component ───────────────────────────────────────────────────

export function AuraRecommendationCard({ text }: { text: string }) {
  const lines = text.split('\n');

  const sections: { title: string; content: string[] }[] = [];
  let currentSection = { title: '', content: [] as string[] };

  for (const line of lines) {
    if (line.startsWith('### ')) {
      if (currentSection.title || currentSection.content.length > 0) {
        sections.push(currentSection);
      }
      currentSection = { title: line.replace('### ', '').trim(), content: [] };
    } else {
      if (currentSection.content.length === 0 && !line.trim()) continue;
      currentSection.content.push(line);
    }
  }
  if (currentSection.title || currentSection.content.length > 0) {
    sections.push(currentSection);
  }

  // If no structured sections found, return null for plain-text fallback
  if (sections.filter(s => s.title).length === 0) {
    return null;
  }

  // Filter out score sections entirely (they are model-generated and forbidden)
  const filteredSections = sections.filter(s => !isScoreSection(s.title));

  return (
    <div
      className="mt-2 rounded-xl overflow-hidden"
      style={{
        background: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.05)',
      }}
    >
      {filteredSections.map((section, idx) => {
        const isFirst = idx === 0;

        if (!section.title && section.content.length > 0) {
          // Preamble before any headers
          return (
            <div key={idx} className="px-5 pt-4 pb-2">
              {section.content.map((c, i) =>
                c.trim() ? (
                  <p key={i} style={{
                    fontFamily: 'var(--font-montserrat), sans-serif',
                    fontSize: '0.88rem',
                    fontWeight: 300,
                    lineHeight: 1.8,
                    color: 'rgba(255, 255, 255, 0.85)',
                  }}>
                    {stripBold(c)}
                  </p>
                ) : null
              )}
            </div>
          );
        }

        return (
          <div key={idx}>
            {/* Subtle divider between sections (not before first) */}
            {!isFirst && (
              <div style={{
                height: '1px',
                background: 'rgba(255, 255, 255, 0.05)',
                margin: '0 20px',
              }} />
            )}

            <div className="px-5 py-4">
              <h4
                style={{
                  fontFamily: 'var(--font-cormorant), Georgia, serif',
                  fontSize: '1rem',
                  fontWeight: 500,
                  color: '#CA8A04',
                  letterSpacing: '0.02em',
                  marginBottom: '0.5rem',
                }}
              >
                {section.title}
              </h4>

              <div className="space-y-1.5">
                {section.content.map((line, lineIdx) => {
                  if (!line.trim()) return null;

                  // Try to parse as a garment label line
                  const garment = parseGarmentLine(line);
                  if (garment) {
                    return (
                      <div key={lineIdx} className="flex gap-2 items-baseline">
                        <span style={{
                          fontFamily: 'var(--font-montserrat), sans-serif',
                          fontSize: '0.78rem',
                          fontWeight: 500,
                          color: 'rgba(255, 255, 255, 0.55)',
                          minWidth: '80px',
                          flexShrink: 0,
                        }}>
                          {garment.label}
                        </span>
                        <span style={{
                          fontFamily: 'var(--font-montserrat), sans-serif',
                          fontSize: '0.85rem',
                          fontWeight: 300,
                          lineHeight: 1.7,
                          color: 'rgba(255, 255, 255, 0.8)',
                        }}>
                          {stripBold(garment.value)}
                        </span>
                      </div>
                    );
                  }

                  // Bullet line
                  if (line.startsWith('- ') || line.startsWith('* ')) {
                    return (
                      <div key={lineIdx} className="flex gap-2 items-baseline">
                        <span style={{ color: 'rgba(255, 255, 255, 0.25)', flexShrink: 0 }}>•</span>
                        <span style={{
                          fontFamily: 'var(--font-montserrat), sans-serif',
                          fontSize: '0.85rem',
                          fontWeight: 300,
                          lineHeight: 1.7,
                          color: 'rgba(255, 255, 255, 0.75)',
                        }}>
                          {stripBold(stripBulletPrefix(line))}
                        </span>
                      </div>
                    );
                  }

                  // Normal text
                  return (
                    <p
                      key={lineIdx}
                      style={{
                        fontFamily: 'var(--font-montserrat), sans-serif',
                        fontSize: '0.85rem',
                        fontWeight: 300,
                        lineHeight: 1.7,
                        color: 'rgba(255, 255, 255, 0.75)',
                      }}
                    >
                      {stripBold(line)}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
