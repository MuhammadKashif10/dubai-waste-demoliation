import Link from 'next/link';
import { site } from '@/lib/site';
import { services } from '@/lib/services';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap grid sec" style={{ paddingTop: 64, paddingBottom: 40, rowGap: 40, alignItems: 'start' }}>
        <div className="tf" style={{ gridColumn: '1 / span 4' }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo.svg" alt="Dubai Demolition Waste" width={358} height={104} style={{ display: 'block', height: 104, width: 'auto', marginLeft: -22 }} />
          <p style={{ marginTop: 16, maxWidth: '22em' }}>
            Demolition, removal and construction waste services in {site.city}, {site.country}.
          </p>
          {site.phone && <p style={{ marginTop: 12 }}><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a></p>}
          {site.email && <p><a href={`mailto:${site.email}`}>{site.email}</a></p>}
        </div>
        <nav className="tf" aria-label="Services" style={{ gridColumn: '6 / span 4' }}>
          <p className="small" style={{ marginBottom: 12, fontWeight: 600 }}>Services</p>
          <ul className="list" style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 16 }}>
            {services.map((s) => (
              <li key={s.slug} style={{ border: 0 }}>
                <Link href={`/services/${s.slug}`} style={{ textDecoration: 'none' }}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="tf" aria-label="Footer" style={{ gridColumn: '10 / span 3' }}>
          <p className="small" style={{ marginBottom: 12, fontWeight: 600 }}>Site</p>
          <ul className="list" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {[
              ['/services', 'Services'],
              ['/areas', 'Areas'],
              ['/about', 'About'],
              ['/blog', 'Blog'],
              ['/contact', 'Contact'],
            ].map(([href, label]) => (
              <li key={href} style={{ border: 0 }}>
                <Link href={href} style={{ textDecoration: 'none' }}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="wrap" style={{ paddingBottom: 32 }}>
        <div className="bottom small m-stack">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <span>{site.domain}</span>
        </div>
      </div>
    </footer>
  );
}
