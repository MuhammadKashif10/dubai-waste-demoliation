import type { Metadata } from 'next';
import { site, absoluteUrl } from './site';

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  publishedTime?: string | null;
  modifiedTime?: string | null;
  noindex?: boolean;
};

/** Builds unique title, description, canonical URL, Open Graph and Twitter tags for a page. */
export function pageMetadata(m: PageMeta): Metadata {
  const image = m.image ?? site.ogImage;
  const og: NonNullable<Metadata['openGraph']> = {
    type: m.type ?? 'website',
    url: absoluteUrl(m.path),
    siteName: site.name,
    locale: site.locale,
    title: m.title,
    description: m.description,
    images: [{ url: image, alt: m.imageAlt ?? site.name }],
  };
  if (m.type === 'article') {
    Object.assign(og, {
      ...(m.publishedTime ? { publishedTime: m.publishedTime } : {}),
      ...(m.modifiedTime ? { modifiedTime: m.modifiedTime } : {}),
    });
  }
  return {
    title: m.title,
    description: m.description,
    alternates: { canonical: m.path },
    openGraph: og,
    twitter: { card: 'summary_large_image', title: m.title, description: m.description, images: [image] },
    ...(m.noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

// ---------- JSON-LD (schema.org) ----------

const orgId = `${site.url}/#organization`;
const websiteId = `${site.url}/#website`;

/** The business entity. Contact fields are only included once the owner supplies them. */
export function organizationLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    '@id': orgId,
    name: site.name,
    url: site.url,
    logo: absoluteUrl('/brand/logo.svg'),
    image: absoluteUrl(site.ogImage),
    description: site.description,
    areaServed: { '@type': 'City', name: site.city, containedInPlace: { '@type': 'Country', name: site.country } },
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.email ? { email: site.email } : {}),
    ...(site.address
      ? { address: { '@type': 'PostalAddress', ...site.address, addressCountry: site.countryCode } }
      : {}),
    ...(site.openingHours ? { openingHours: site.openingHours } : {}),
    ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  };
}

export function websiteLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId,
    url: site.url,
    name: site.name,
    inLanguage: 'en',
    publisher: { '@id': orgId },
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function serviceLd(s: { name: string; summary: string; path: string; image: string; areaName?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.name,
    serviceType: s.name,
    description: s.summary,
    url: absoluteUrl(s.path),
    image: absoluteUrl(s.image),
    provider: { '@id': orgId },
    areaServed: s.areaName
      ? { '@type': 'Place', name: `${s.areaName}, ${site.city}` }
      : { '@type': 'City', name: site.city },
  };
}

export function itemListLd(name: string, items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, url: absoluteUrl(it.path) })),
  };
}

export function articleLd(p: {
  title: string;
  description: string;
  path: string;
  image: string;
  publishedAt: string | null;
  updatedAt?: string | null;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.description,
    mainEntityOfPage: absoluteUrl(p.path),
    image: absoluteUrl(p.image),
    author: { '@id': orgId },
    publisher: { '@id': orgId },
    inLanguage: 'en',
    ...(p.publishedAt ? { datePublished: p.publishedAt } : {}),
    ...(p.updatedAt || p.publishedAt ? { dateModified: p.updatedAt ?? p.publishedAt } : {}),
  };
}
