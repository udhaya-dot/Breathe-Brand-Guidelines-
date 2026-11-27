import Link from 'next/link';
export default function NotFound() {
  return (
    <div style={{ padding: 40, minHeight: '60vh' }}>
      <h1 style={{ fontWeight: 300, fontSize: 64, letterSpacing: '-0.04em', margin: 0 }}>Not found</h1>
      <p style={{ color: 'var(--ink-2)' }}>That page isn’t in the guide. <Link href="/introduction" style={{ textDecoration: 'underline' }}>Start at the introduction</Link>.</p>
    </div>
  );
}
