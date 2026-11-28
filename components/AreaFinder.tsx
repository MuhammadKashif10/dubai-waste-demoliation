'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

type Group = { name: string; areas: { name: string; slug: string }[] };

export default function AreaFinder({ groups }: { groups: Group[] }) {
  const [q, setQ] = useState('');
  const needle = q.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      groups
        .map((g) => ({ ...g, areas: g.areas.filter((a) => !needle || a.name.toLowerCase().includes(needle)) }))
        .filter((g) => g.areas.length > 0),
    [groups, needle],
  );
  const count = filtered.reduce((n, g) => n + g.areas.length, 0);

  return (
    <>
      <div className="grid" style={{ rowGap: 16, padding: '56px 0 40px', alignItems: 'end' }}>
        <div className="field tf" style={{ gridColumn: '1 / span 5' }}>
          <label htmlFor="area-q">Find an area</label>
          <input id="area-q" type="search" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} aria-describedby="area-count" />
        </div>
        <p id="area-count" className="small tf" aria-live="polite" style={{ gridColumn: '7 / span 6', paddingBottom: 14 }}>
          {needle ? `${count} ${count === 1 ? 'area matches' : 'areas match'}` : `${count} areas`}
        </p>
      </div>
      {filtered.map((g) => (
        <section key={g.name} className="grid group-block" aria-label={g.name}>
          <h2 className="disp h-s tf" style={{ gridColumn: '1 / span 4', paddingTop: 12 }}>
            {g.name}
          </h2>
          <ul className="area-list tf" style={{ gridColumn: '5 / span 8' }}>
            {g.areas.map((a) => (
              <li key={a.slug}>
                <Link className="plain" href={`/areas/${a.slug}`}>
                  <span className="t">{a.name}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      {filtered.length === 0 && (
        <div style={{ borderTop: '1px solid var(--color-ink)', padding: '40px 0 8px' }}>
          <p style={{ fontSize: 20 }}>No area in the list matches that name.</p>
          <p style={{ marginTop: 8 }}>
            We may still cover it. <Link href="/contact">Send an enquiry</Link> with the location.
          </p>
        </div>
      )}
    </>
  );
}
