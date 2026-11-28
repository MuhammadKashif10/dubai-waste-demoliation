import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { preload } from 'react-dom';
import HeroVideo from '@/components/HeroVideo';
import JsonLd from '@/components/JsonLd';
import { EnquiryBand, PostRow, ServiceItem } from '@/components/Blocks';
import { groups, servicesInGroup, services } from '@/lib/services';
import { posts } from '@/lib/posts';
import { itemListLd, pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

const homeTitle = `Demolition and Waste Services in Dubai | ${site.name}`;

// `absolute` stops the layout's title template from adding the brand a second time.
export const metadata: Metadata = {
  ...pageMetadata({ title: homeTitle, description: site.description, path: '/' }),
  title: { absolute: homeTitle },
};

const groupImages: Record<string, { src: string; alt: string }> = {
  removal: { src: '/media/home-removal.jpg', alt: 'Marble floor tiles partly lifted, showing the screed beneath' },
  demolition: { src: '/media/home-demolition.jpg', alt: 'Open interior after a partition wall has been removed' },
  waste: { src: '/media/home-waste.jpg', alt: 'Cleared, level construction site with the Dubai skyline in the distance' },
};

export default function HomePage() {
  preload('/media/hero-poster.jpg', { as: 'image', fetchPriority: 'high' });

  return (
    <main>
      <JsonLd data={itemListLd('Services', services.map((s) => ({ name: s.name, path: `/services/${s.slug}` })))} />

      <section aria-labelledby="hero-h" style={{ overflow: 'hidden' }}>
        <div className="wrap grid">
          <div className="tf sec" style={{ gridColumn: '1 / span 7', paddingTop: 120, paddingBottom: 120, paddingRight: 32, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <h1 id="hero-h" className="disp h-xl" style={{ maxWidth: '9em' }}>
              Demolition and waste services in Dubai.
            </h1>
            <p className="lead" style={{ marginTop: 32 }}>
              Tile, stone and ceiling removal, interior strip-outs, wall, roof and building demolition, and clearing the construction waste once the work is done.
            </p>
            <div className="m-stack" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px 32px', marginTop: 44 }}>
              <Link className="btn" href="/contact">
                Discuss a project
              </Link>
              <Link href="/services" style={{ fontWeight: 600 }}>
                See the services
              </Link>
            </div>
          </div>
          <HeroVideo src="/media/hero.mp4" poster="/media/hero-poster.jpg" />
        </div>
      </section>

      <section className="sec ruled" aria-labelledby="svc-h" style={{ paddingBottom: 64 }}>
        <div className="wrap">
          <div className="m-stack" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, marginBottom: 40 }}>
            <h2 id="svc-h" className="disp h-m">
              Services
            </h2>
            <Link href="/services" style={{ fontWeight: 600 }}>
              All services
            </Link>
          </div>
          {groups.map((g) => (
            <div key={g.key} className="grid" style={{ rowGap: 28, padding: '40px 0', borderTop: '1px solid var(--color-ink)' }}>
              <div className="tf" style={{ gridColumn: '1 / span 5' }}>
                <Image className="ph r-3-2" src={groupImages[g.key].src} alt={groupImages[g.key].alt} width={1200} height={800} sizes="(max-width: 1023px) 100vw, 40vw" />
              </div>
              <div className="tf" style={{ gridColumn: '7 / span 6' }}>
                <h3 className="disp h-s" style={{ marginBottom: 8 }}>
                  {g.label}
                </h3>
                <ul className="list">
                  {servicesInGroup(g.key).map((s) => (
                    <ServiceItem key={s.slug} service={s} size={19} />
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec statement">
        <div className="wrap grid" style={{ rowGap: 24 }}>
          <p className="tf" style={{ gridColumn: '1 / span 9', fontSize: 'clamp(24px, 2.6vw, 36px)', lineHeight: 1.35 }}>
            One enquiry can cover both sides of a job: the removal or demolition itself, and the construction waste it leaves behind.
          </p>
          <p className="tf" style={{ gridColumn: '1 / span 6' }}>
            <Link href="/about" style={{ fontWeight: 600 }}>
              About the work
            </Link>
          </p>
        </div>
      </section>

      <section className="sec" aria-labelledby="blog-h">
        <div className="wrap">
          <div className="m-stack" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 16, marginBottom: 40 }}>
            <h2 id="blog-h" className="disp h-m">
              From the blog
            </h2>
            <Link href="/blog" style={{ fontWeight: 600 }}>
              All articles
            </Link>
          </div>
          <ul className="list closed">
            {posts.slice(0, 3).map((p) => (
              <PostRow key={p.slug} post={p} />
            ))}
          </ul>
        </div>
      </section>

      <EnquiryBand />
    </main>
  );
}
