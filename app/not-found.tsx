import Link from 'next/link';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <main className="ruled">
      <section className="sec">
        <div className="wrap">
          <h1 className="disp h-l">Page not found</h1>
          <p style={{ marginTop: 24, maxWidth: '32em' }}>The page you were looking for has moved or does not exist.</p>
          <ul style={{ marginTop: 24, paddingLeft: 20, display: 'flex', flexDirection: 'column', gap: 8 }}>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/areas">Areas</Link></li>
            <li><Link href="/contact">Discuss a project</Link></li>
          </ul>
        </div>
      </section>
    </main>
  );
}
