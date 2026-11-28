import Link from 'next/link';
import Image from 'next/image';
import JsonLd from '@/components/JsonLd';
import { Breadcrumbs, EnquiryBand } from '@/components/Blocks';
import { groups, services, servicesInGroup } from '@/lib/services';
import { breadcrumbLd, itemListLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Demolition, Removal and Waste Services in Dubai',
  description:
    'Eight services in Dubai: tile, marble, granite and ceiling removal, wall, roof, interior and building demolition, and construction waste collection and disposal.',
  path: '/services',
  image: '/media/services-header.jpg',
});

export default function ServicesPage() {
  return (
    <main className="ruled">
      <JsonLd
        data={[
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
          ]),
          itemListLd('Services', services.map((s) => ({ name: s.name, path: `/services/${s.slug}` }))),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services' }]} />
      </div>
      <section className="sec" aria-labelledby="svc-h" style={{ paddingTop: 72, paddingBottom: 72 }}>
        <div className="wrap grid" style={{ rowGap: 24, alignItems: 'end' }}>
          <h1 id="svc-h" className="disp h-xl tf" style={{ gridColumn: '1 / span 6' }}>
            Services
          </h1>
          <p className="tf" style={{ gridColumn: '7 / span 5', fontSize: 20 }}>
            Eight services in Dubai, from removing a single finish to demolishing a building, plus clearing the construction waste afterwards.
          </p>
        </div>
      </section>
      <div className="wrap" style={{ paddingBottom: 72 }}>
        <Image className="ph band" src="/media/services-header.jpg" alt="Large empty concrete floor with rows of columns in soft daylight" width={1376} height={768} sizes="100vw" priority />
        <div style={{ height: 72 }} />
        {groups.map((g) => (
          <section key={g.key} className="grid group-block" aria-labelledby={`g-${g.key}`}>
            <h2 id={`g-${g.key}`} className="disp h-s tf" style={{ gridColumn: '1 / span 4', paddingTop: 18 }}>
              {g.label}
            </h2>
            <ul className="list tf" style={{ gridColumn: '5 / span 8' }}>
              {servicesInGroup(g.key).map((s) => (
                <li key={s.slug}>
                  <Link className="plain svc-thumb" href={`/services/${s.slug}`}>
                    <Image className="ph r-4-3" src={s.image} alt={s.imageAlt} width={400} height={300} sizes="200px" />
                    <span>
                      <span className="t sub" style={{ display: 'block', marginBottom: 6 }}>
                        {s.name}
                      </span>
                      <span className="muted" style={{ display: 'block', fontSize: 17 }}>
                        {s.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <EnquiryBand heading="Not sure which one you need?" text="Describe the job in your own words. The enquiry form has a “Not sure yet” option." />
    </main>
  );
}
