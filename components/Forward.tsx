import Link from 'next/link';

/**
 * A retired page address that forwards somewhere else. The site is a static export, so there is no
 * server redirect: a meta refresh does it, with a link as a fallback. Used by /graphics and the removed
 * pages (/motion, /social-media, /made-with-ai). These pages are not in PAGES, so never in the sidebar or search.
 */
export default function Forward({ to, message, label }: { to: string; message: string; label: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <div className="page-body" style={{ paddingTop: 80 }}>
        <p className="sec-text">{message} <Link href={to} className="inline-link">{label}</Link>.</p>
      </div>
    </>
  );
}
