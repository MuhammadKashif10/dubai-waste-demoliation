import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/Blocks';
import { getService, groups, services } from '@/lib/services';
import { breadcrumbLd, pageMetadata, serviceLd } from '@/lib/seo';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return pageMetadata({
    title: `${s.shortName} in Dubai`,
    description: `${s.summary} ${s.name} for projects in Dubai. Send an enquiry with your project details.`,
    path: `/services/${s.slug}`,
    image: s.image,
    imageAlt: s.imageAlt,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const group = groups.find((g) => g.key === s.group)!;
  const related = s.related.map(getService).filter(Boolean) as NonNullable<ReturnType<typeof getService>>[];
  const path = `/services/${s.slug}`;

  return (
    <main className="ruled">
      <JsonLd
        data={[
          serviceLd({ name: s.name, summary: s.summary, path, image: s.image }),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Services', path: '/services' },
            { name: s.name, path },
          ]),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Services', href: '/services' }, { name: s.name }]} />
      </div>
      <section className="sec" style={{ paddingTop: 64 }}>
        <div className="wrap grid" style={{ rowGap: 64 }}>
          <article className="tf" style={{ gridColumn: '1 / span 7' }}>
            <p className="small" style={{ marginBottom: 16 }}>
              {group.label}
            </p>
            <h1 className="disp h-l" style={{ maxWidth: '12em' }}>
              {s.name}
            </h1>
            <p className="lead" style={{ marginTop: 32 }}>
              {s.summary}
            </p>
            <Image className="ph r-4-3" src={s.image} alt={s.imageAlt} width={1200} height={900} sizes="(max-width: 1023px) 100vw, 55vw" priority style={{ marginTop: 48 }} />
            <div className="prose" style={{ marginTop: 24 }}>
              <h2>What it covers</h2>
              {s.body.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <h2>What to tell us</h2>
              <ul>
                {s.enquiry.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          </article>
          <aside className="tf" style={{ gridColumn: '9 / span 4', display: 'flex', flexDirection: 'column', gap: 48 }}>
            <div className="card">
              <h2 className="disp" style={{ fontSize: 28 }}>
                Ask about this service
              </h2>
              <p className="muted" style={{ margin: '12px 0 24px', fontSize: 17 }}>
                Send the details of your project through the enquiry form.
              </p>
              <Link className="btn" href={`/contact?service=${s.slug}`}>
                Discuss a project
              </Link>
            </div>
            <nav aria-labelledby="rel-h">
              <h2 id="rel-h" style={{ fontSize: 17, fontWeight: 600, margin: '0 0 8px' }}>
                Related services
              </h2>
              <ul className="list closed">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link className="plain" href={`/services/${r.slug}`} style={{ padding: '16px 0' }}>
                      <span className="t" style={{ fontWeight: 600, fontSize: 17 }}>
                        {r.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <p>
              <Link href="/areas" style={{ fontWeight: 600 }}>
                Areas we cover in Dubai
              </Link>
            </p>
          </aside>
        </div>
      </section>
    </main>
  );
}
