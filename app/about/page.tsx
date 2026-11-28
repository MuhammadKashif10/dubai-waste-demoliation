import Link from 'next/link';
import Image from 'next/image';
import JsonLd from '@/components/JsonLd';
import { Breadcrumbs, EnquiryBand } from '@/components/Blocks';
import { groups, servicesInGroup } from '@/lib/services';
import { breadcrumbLd, pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'About Us',
  description: `${site.name} carries out demolition, removal and post-demolition construction-waste work in Dubai, from single finishes to whole buildings.`,
  path: '/about',
  image: '/media/about-portrait.jpg',
});

export default function AboutPage() {
  return (
    <main className="ruled">
      <JsonLd
        data={[
          { '@context': 'https://schema.org', '@type': 'AboutPage', url: `${site.url}/about`, name: `About ${site.name}`, about: { '@id': `${site.url}/#organization` } },
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'About' }]} />
      </div>
      <section className="sec" aria-labelledby="ab-h" style={{ paddingTop: 72 }}>
        <div className="wrap grid" style={{ rowGap: 48 }}>
          <div className="tf" style={{ gridColumn: '1 / span 4' }}>
            <h1 id="ab-h" className="disp h-xl">
              About
            </h1>
            <Image className="ph r-4-5 t-wide m-wide" src="/media/about-portrait.jpg" alt="Tall concrete interior with a double-height window and soft daylight" width={896} height={1200} sizes="(max-width: 1023px) 100vw, 30vw" priority style={{ marginTop: 48 }} />
          </div>
          <div className="tf" style={{ gridColumn: '6 / span 6' }}>
            <p style={{ fontSize: 'clamp(22px, 2vw, 28px)', lineHeight: 1.4 }}>
              {site.name} carries out demolition, removal and post-demolition construction-waste work in Dubai.
            </p>
            <p className="muted" style={{ marginTop: 24, maxWidth: '34em' }}>
              Jobs range from removing a single finish, such as floor tiles, stone or a false ceiling, to taking down walls, roofs and whole buildings. The construction waste that demolition produces can be collected, transported and disposed of as part of the same enquiry.
            </p>
            <dl style={{ margin: '48px 0 0', display: 'grid', gridTemplateColumns: '160px minmax(0, 1fr)', borderTop: '1px solid var(--color-rule)' }}>
              <dt className="muted" style={{ padding: '14px 0', borderBottom: '1px solid var(--color-rule)' }}>Location</dt>
              <dd style={{ margin: 0, padding: '14px 0', borderBottom: '1px solid var(--color-rule)' }}>Dubai</dd>
              <dt className="muted" style={{ padding: '14px 0', borderBottom: '1px solid var(--color-rule)' }}>Website</dt>
              <dd style={{ margin: 0, padding: '14px 0', borderBottom: '1px solid var(--color-rule)' }}>{site.domain}</dd>
            </dl>
          </div>
        </div>
      </section>
      <section className="sec" aria-labelledby="cov-h" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Image className="ph band" src="/media/about-wide.jpg" alt="Dubai skyline at dawn seen across a cleared, level site" width={1376} height={768} sizes="100vw" />
          <h2 id="cov-h" className="disp h-m" style={{ margin: '72px 0 40px' }}>
            The work
          </h2>
          <div className="grid" style={{ rowGap: 40 }}>
            {groups.map((g, i) => (
              <div key={g.key} className="tf" style={{ gridColumn: `${1 + i * 4} / span 4` }}>
                <h3 className="sub" style={{ fontSize: 20, paddingTop: 18, borderTop: '1px solid var(--color-ink)', marginBottom: 12 }}>
                  {g.label}
                </h3>
                <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 17 }}>
                  {servicesInGroup(g.key).map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`}>{s.name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <EnquiryBand />
    </main>
  );
}
