'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { PostRow } from './Blocks';
import { categories, type Post } from '@/lib/posts';

export default function BlogList({ posts }: { posts: Post[] }) {
  const [cat, setCat] = useState<string>('All');
  const list = cat === 'All' ? posts : posts.filter((p) => p.category === cat);
  const [featured, ...rest] = list;

  return (
    <>
      <div role="group" aria-label="Filter articles by topic" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingBottom: 40 }}>
        {['All', ...categories].map((c) => (
          <button key={c} className="chip" type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>
            {c}
          </button>
        ))}
      </div>
      {featured && (
        <Link className="plain grid" href={`/blog/${featured.slug}`} style={{ padding: '48px 0 56px', borderTop: '1px solid var(--color-ink)', rowGap: 20 }}>
          <span className="tf" style={{ gridColumn: '1 / span 7' }}>
            <Image className="ph r-3-2" src={featured.image} alt={featured.imageAlt} width={1200} height={800} sizes="(max-width: 1023px) 100vw, 55vw" priority />
          </span>
          <span className="tf" style={{ gridColumn: '8 / span 5', alignSelf: 'center' }}>
            <span className="small" style={{ display: 'block', marginBottom: 12 }}>
              {featured.category}
            </span>
            <h2 className="t disp" style={{ margin: 0, fontSize: 'clamp(32px, 3.2vw, 48px)', lineHeight: 1.12 }}>
              {featured.title}
            </h2>
            <span style={{ display: 'block', marginTop: 20, fontSize: 20, maxWidth: '32em' }}>{featured.excerpt}</span>
            <span style={{ display: 'inline-block', marginTop: 24, fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 4 }}>Read the article</span>
          </span>
        </Link>
      )}
      <ul className="list closed">
        {rest.map((p) => (
          <PostRow key={p.slug} post={p} headingLevel="h2" />
        ))}
      </ul>
    </>
  );
}
