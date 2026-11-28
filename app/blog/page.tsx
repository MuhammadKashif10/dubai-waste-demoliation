import JsonLd from '@/components/JsonLd';
import BlogList from '@/components/BlogList';
import { Breadcrumbs, EnquiryBand } from '@/components/Blocks';
import { posts } from '@/lib/posts';
import { breadcrumbLd, pageMetadata } from '@/lib/seo';
import { site, absoluteUrl } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Blog: Demolition, Removal and Construction Waste Advice',
  description: 'Practical notes on demolition, removal and construction waste in Dubai, written to help you plan a job and describe it clearly.',
  path: '/blog',
  image: posts[0].image,
});

export default function BlogPage() {
  return (
    <main className="ruled">
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'Blog',
            url: absoluteUrl('/blog'),
            name: `${site.name} blog`,
            publisher: { '@id': `${site.url}/#organization` },
            blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: absoluteUrl(`/blog/${p.slug}`) })),
          },
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Blog' }]} />
      </div>
      <section className="sec" aria-labelledby="bl-h" style={{ paddingTop: 72, paddingBottom: 56 }}>
        <div className="wrap grid" style={{ rowGap: 24, alignItems: 'end' }}>
          <h1 id="bl-h" className="disp h-xl tf" style={{ gridColumn: '1 / span 6' }}>
            Blog
          </h1>
          <p className="tf" style={{ gridColumn: '7 / span 5', fontSize: 20 }}>
            Practical notes on demolition, removal and construction waste, written to help you plan a job and describe it clearly.
          </p>
        </div>
      </section>
      <div className="wrap" style={{ paddingBottom: 104 }}>
        <BlogList posts={posts} />
      </div>
      <EnquiryBand />
    </main>
  );
}
