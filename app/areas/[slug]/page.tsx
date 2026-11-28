import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Blocks';
import { areas, getArea, nearbyAreas } from '@/lib/areas';
import { services } from '@/lib/services';
import { breadcrumbLd, pageMetadata, serviceLd } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) return {};
  return pageMetadata({
    title: `Demolition and Waste Services in ${a.name}, Dubai`,
    description: `Removal, demolition and construction waste services for projects in ${a.name}, Dubai: tile and stone removal, strip-outs, wall, roof and building demolition, and waste collection.`,
    path: `/areas/${a.slug}`,
    image: '/media/services-header.jpg',
  });
}

export default async function AreaPage({ params }: Props) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();
  const path = `/areas/${a.slug}`;
  const near = nearbyAreas(a);

  return (
    <main className="ruled">
      <JsonLd
        data={[
          serviceLd({
            name: `Demolition and waste services in ${a.name}`,
            summary: `Removal, demolition and construction waste services for projects in ${a.name}, Dubai.`,
            path,
            image: '/media/services-header.jpg',
            areaName: a.name,
          }),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Areas', path: '/areas' },
            { name: a.name, path },
          ]),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Areas', href: '/areas' }, { name: a.name }]} />
      </div>
      <section className="sec" style={{ paddingTop: 64, paddingBottom: 56 }}>
        <div className="wrap grid" style={{ rowGap: 24, alignItems: 'end' }}>
          <h1 className="disp h-l tf" style={{ gridColumn: '1 / span 8', maxWidth: '12em' }}>
            Demolition and waste services in {a.name}
          </h1>
          <p className="tf" style={{ gridColumn: '9 / span 4', fontSize: 20 }}>
            {a.intro ?? `Removal, demolition and construction waste services for projects in ${a.name}, Dubai.`}
          </p>
        </div>
      </section>
      <div className="wrap">
        <Image className="ph band" src="/media/services-header.jpg" alt="Large empty concrete floor with rows of columns in soft daylight" width={1376} height={768} sizes="100vw" priority />
      </div>
      <section className="sec" style={{ paddingTop: 72 }}>
        <div className="wrap grid" style={{ rowGap: 56 }}>
          <div className="tf" style={{ gridColumn: '1 / span 7' }}>
            <h2 className="sub" style={{ fontSize: 24, marginBottom: 8 }}>
              Services in {a.name}
            </h2>
            <p className="muted" style={{ marginBottom: 20, maxWidth: '34em' }}>
              All eight services are available for projects in this area.
            </p>
            <ul className="list closed">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link className="plain" href={`/services/${s.slug}`} style={{ padding: '14px 0' }}>
                    <span className="t" style={{ fontWeight: 600 }}>
                      {s.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="prose">
              <h2>What to tell us about the project</h2>
              <ul>
                <li>The building or community name, and the floor or unit if relevant</li>
                <li>What needs to come out, and what should stay</li>
                <li>Whether you also need the construction waste cleared</li>
                <li>Any date you are working to</li>
              </ul>
            </div>
          </div>
          <aside className="tf" style={{ gridColumn: '9 / span 4', display: 'flex', flexDirection: 'column', gap: 48 }}>
            <div className="card">
              <h2 className="disp" style={{ fontSize: 28 }}>
                A project in {a.name}?
              </h2>
              <p className="muted" style={{ margin: '12px 0 24px', fontSize: 17 }}>
                Send the details through the enquiry form.
              </p>
              <Link className="btn" href={`/contact?area=${a.slug}`}>
                Discuss a project
              </Link>
            </div>
            <nav aria-labelledby="near-h" style={{ borderTop: '1px solid var(--color-ink)', paddingTop: 20 }}>
              <h2 id="near-h" style={{ fontSize: 17, fontWeight: 600, margin: '0 0 12px' }}>
                Nearby areas
              </h2>
              <ul className="list" style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 17 }}>
                {near.map((n) => (
                  <li key={n.slug} style={{ border: 0 }}>
                    <Link href={`/areas/${n.slug}`}>{n.name}</Link>
                  </li>
                ))}
              </ul>
              <p style={{ marginTop: 20 }}>
                <Link href="/areas" style={{ fontWeight: 600 }}>
                  All areas
                </Link>
              </p>
            </nav>
          </aside>
        </div>
      </section>
    </main>
  );
}
