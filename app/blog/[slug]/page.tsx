import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { Breadcrumbs, PostRow } from '@/components/Blocks';
import { formatDate, getPost, posts, readingMinutes } from '@/lib/posts';
import { getService } from '@/lib/services';
import { articleLd, breadcrumbLd, pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) return {};
  return pageMetadata({
    title: p.title,
    description: p.excerpt,
    path: `/blog/${p.slug}`,
    image: p.image,
    imageAlt: p.imageAlt,
    type: 'article',
    publishedTime: p.publishedAt,
    modifiedTime: p.updatedAt,
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const p = getPost(slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  const related = p.relatedServices.map(getService).filter(Boolean) as NonNullable<ReturnType<typeof getService>>[];

  return (
    <main className="ruled">
      <JsonLd
        data={[
          articleLd({ title: p.title, description: p.excerpt, path, image: p.image, publishedAt: p.publishedAt, updatedAt: p.updatedAt }),
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
            { name: p.title, path },
          ]),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Blog', href: '/blog' }, { name: p.title }]} />
      </div>
      <article>
        <header className="wrap grid sec" style={{ paddingTop: 64, paddingBottom: 56 }}>
          <div className="tf" style={{ gridColumn: '1 / span 9' }}>
            <p className="small" style={{ marginBottom: 16 }}>
              {p.category}
            </p>
            <h1 className="disp h-l" style={{ maxWidth: '14em' }}>
              {p.title}
            </h1>
            <p className="small" style={{ marginTop: 28, display: 'flex', flexWrap: 'wrap', gap: '6px 20px' }}>
              <span>{site.name}</span>
              {p.publishedAt && <time dateTime={p.publishedAt}>{formatDate(p.publishedAt)}</time>}
              <span>{readingMinutes(p)} min read</span>
            </p>
          </div>
        </header>
        <div className="wrap">
          <Image className="ph band" src={p.image} alt={p.imageAlt} width={1200} height={896} sizes="100vw" priority />
        </div>
        <div className="wrap grid" style={{ rowGap: 56, paddingTop: 64, paddingBottom: 104 }}>
          <div className="tf prose" style={{ gridColumn: '1 / span 7' }}>
            {p.body.map((b, i) => {
              if (b.type === 'h2') return <h2 key={i}>{b.text}</h2>;
              if (b.type === 'ul')
                return (
                  <ul key={i}>
                    {b.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                );
              return (
                <p key={i} style={i === 0 ? { fontSize: 22, lineHeight: 1.5 } : undefined}>
                  {b.text}
                </p>
              );
            })}
          </div>
          <aside className="tf" style={{ gridColumn: '9 / span 4', display: 'flex', flexDirection: 'column', gap: 40 }}>
            <div style={{ borderTop: '1px solid var(--color-ink)', paddingTop: 20 }}>
              <h2 style={{ fontSize: 17, fontWeight: 600, margin: '0 0 12px' }}>Ready to send the details?</h2>
              <Link className="btn" href="/contact">
                Discuss a project
              </Link>
            </div>
            <nav aria-labelledby="rs-h" style={{ borderTop: '1px solid var(--color-ink)', paddingTop: 20 }}>
              <h2 id="rs-h" style={{ fontSize: 17, fontWeight: 600, margin: '0 0 8px' }}>
                Related services
              </h2>
              <ul className="list" style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 17 }}>
                {related.map((s) => (
                  <li key={s.slug} style={{ border: 0 }}>
                    <Link href={`/services/${s.slug}`}>{s.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </article>
      <section className="sec surface ruled" aria-labelledby="more-h" style={{ paddingTop: 88 }}>
        <div className="wrap">
          <div className="m-stack" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, marginBottom: 32 }}>
            <h2 id="more-h" className="disp h-m">
              More from the blog
            </h2>
            <Link href="/blog" style={{ fontWeight: 600 }}>
              All articles
            </Link>
          </div>
          <ul className="list closed">
            {more.map((m) => (
              <PostRow key={m.slug} post={m} />
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
