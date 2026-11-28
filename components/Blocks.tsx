import Link from 'next/link';
import Image from 'next/image';
import type { Post } from '@/lib/posts';
import type { Service } from '@/lib/services';

export function EnquiryBand({
  heading = 'Planning a project?',
  text = 'Tell us what needs to come out, where the work is in Dubai, and whether you need the waste cleared afterwards.',
}: {
  heading?: string;
  text?: string;
}) {
  return (
    <section className="sec surface ruled" aria-labelledby="enq-h" style={{ paddingTop: 96, paddingBottom: 96 }}>
      <div className="wrap grid" style={{ rowGap: 24, alignItems: 'end' }}>
        <h2 id="enq-h" className="disp tf" style={{ gridColumn: '1 / span 6', fontSize: 'clamp(36px, 4vw, 56px)' }}>
          {heading}
        </h2>
        <div className="tf" style={{ gridColumn: '8 / span 5' }}>
          <p style={{ marginBottom: 28 }}>{text}</p>
          <Link className="btn" href="/contact">
            Discuss a project
          </Link>
        </div>
      </div>
    </section>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav className="breadcrumb small" aria-label="Breadcrumb">
      <ol>
        {items.map((it, i) => (
          <li key={i} style={{ display: 'flex', gap: 8 }}>
            {i > 0 && <span aria-hidden="true">/</span>}
            {it.href ? (
              <Link href={it.href}>{it.name}</Link>
            ) : (
              <span aria-current={i === items.length - 1 ? 'page' : undefined}>{it.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ServiceItem({ service, size = 20 }: { service: Service; size?: number }) {
  return (
    <li className="svc-item">
      <Link className="plain" href={`/services/${service.slug}`}>
        <span className="t" style={{ fontSize: size }}>
          {service.name}
        </span>
        <span className="muted" style={{ display: 'block', fontSize: 17 }}>
          {service.summary}
        </span>
      </Link>
    </li>
  );
}

export function PostRow({ post, headingLevel = 'h3' }: { post: Post; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel;
  return (
    <li>
      <Link className="plain grid post-row" href={`/blog/${post.slug}`}>
        <span className="tf" style={{ gridColumn: '1 / span 3' }}>
          <Image className="ph r-3-2" src={post.image} alt={post.imageAlt} width={600} height={400} sizes="(max-width: 1023px) 100vw, 25vw" />
        </span>
        <span className="tf" style={{ gridColumn: '5 / span 7' }}>
          <span className="small" style={{ display: 'block', marginBottom: 8 }}>
            {post.category}
          </span>
          <H className="t disp post-title" style={{ margin: 0 }}>
            {post.title}
          </H>
          <span className="muted" style={{ display: 'block', marginTop: 8, fontSize: 17, maxWidth: '36em' }}>
            {post.excerpt}
          </span>
        </span>
      </Link>
    </li>
  );
}
