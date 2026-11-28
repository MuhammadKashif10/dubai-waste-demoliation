'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/services', label: 'Services' },
  { href: '/areas', label: 'Areas' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const pathname = usePathname() || '/';
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const current = (href: string) => (pathname === href || pathname.startsWith(href + '/') ? 'page' : undefined);

  return (
    <header className="site-header">
      <div className="wrap bar">
        <Link href="/" aria-label="Dubai Demolition Waste, home" style={{ textDecoration: 'none' }}>
          {/* Approved primary lockup, used unaltered. Plain <img> keeps the SVG exactly as supplied. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="logo" src="/brand/logo.svg" alt="Dubai Demolition Waste" width={289} height={84} />
        </Link>
        <nav className="nav nav-desk" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={current(l.href)}>
              {l.label}
            </Link>
          ))}
          <Link className="btn hide-t" href="/contact" style={{ marginLeft: 12 }}>
            Discuss a project
          </Link>
        </nav>
        <button
          className="btn-line menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" className="nav mobile-menu" aria-label="Main">
          <div className="wrap">
            <Link href="/" aria-current={pathname === '/' ? 'page' : undefined}>
              Home
            </Link>
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={current(l.href)}>
                {l.label}
              </Link>
            ))}
            <Link className="btn" href="/contact">
              Discuss a project
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
