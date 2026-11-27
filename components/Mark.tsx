/** Interim mark: a 3×3 pixel tile from the mosaic palette. Replace with the real vector mark from Figma. */
export default function Mark({ size = 28 }: { size?: number }) {
  const c = ['#A6E890', '#D3F2CB', '#8FCFE8', '#D3F2CB', '#1E4A2A', '#A6E890', '#8FCFE8', '#A6E890', '#DCF4FC'];
  return (
    <svg width={size} height={size} viewBox="0 0 3 3" aria-label="Breathe ESG mark (placeholder)" role="img" style={{ borderRadius: size / 7, flexShrink: 0 }}>
      {c.map((f, i) => <rect key={i} x={i % 3} y={Math.floor(i / 3)} width="1.02" height="1.02" fill={f} />)}
    </svg>
  );
}

export function Wordmark({ color = 'currentColor', size = 20 }: { color?: string; size?: number }) {
  return (
    <span style={{ color, fontSize: size, fontWeight: 600, letterSpacing: '0.04em', lineHeight: 1, whiteSpace: 'nowrap' }}>BREATHE ESG</span>
  );
}

export function Lockup({ color = 'currentColor', size = 20 }: { color?: string; size?: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: size * 0.45 }}>
      <Mark size={size * 1.15} />
      <Wordmark color={color} size={size} />
    </span>
  );
}
