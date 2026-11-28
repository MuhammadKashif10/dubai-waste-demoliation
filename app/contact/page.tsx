import Image from 'next/image';
import { Suspense } from 'react';
import JsonLd from '@/components/JsonLd';
import EnquiryForm from '@/components/EnquiryForm';
import { Breadcrumbs } from '@/components/Blocks';
import { services } from '@/lib/services';
import { areas } from '@/lib/areas';
import { breadcrumbLd, pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Contact Us: Discuss a Demolition Project in Dubai',
  description: 'Send an enquiry about demolition, removal or construction waste work in Dubai. Tell us the service, the location and a few details about the project.',
  path: '/contact',
  image: '/media/contact.jpg',
});

export default function ContactPage() {
  return (
    <main className="ruled">
      <JsonLd
        data={[
          { '@context': 'https://schema.org', '@type': 'ContactPage', url: `${site.url}/contact`, name: 'Discuss a project', about: { '@id': `${site.url}/#organization` } },
          breadcrumbLd([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />
      <div className="wrap" style={{ paddingTop: 28 }}>
        <Breadcrumbs items={[{ name: 'Home', href: '/' }, { name: 'Contact' }]} />
      </div>
      <section className="sec" aria-labelledby="ct-h" style={{ paddingTop: 72 }}>
        <div className="wrap grid" style={{ rowGap: 48 }}>
          <div className="tf" style={{ gridColumn: '1 / span 4' }}>
            <h1 id="ct-h" className="disp h-l">
              Discuss a project
            </h1>
            <p style={{ marginTop: 28, fontSize: 20, maxWidth: '22em' }}>
              Tell us about the job. Every field is optional, so share as much as is useful.
            </p>
            <address className="small" style={{ marginTop: 40, fontStyle: 'normal' }}>
              {site.city}
              <br />
              {site.domain}
              {site.phone && (
                <>
                  <br />
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
                </>
              )}
              {site.email && (
                <>
                  <br />
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </>
              )}
            </address>
            <Image className="ph r-4-5 t-wide m-hide" src="/media/contact.jpg" alt="" width={896} height={1200} sizes="30vw" style={{ marginTop: 48 }} />
          </div>
          <div className="tf" style={{ gridColumn: '6 / span 7' }}>
            <Suspense>
              <EnquiryForm services={services.map((s) => ({ slug: s.slug, name: s.name }))} areas={areas.map((a) => ({ slug: a.slug, name: a.name }))} />
            </Suspense>
          </div>
        </div>
      </section>
    </main>
  );
}
