export const site = {
  name: 'Dubai Demolition Waste',
  url: 'https://dubaidemolitionwaste.com',
  domain: 'dubaidemolitionwaste.com',
  description:
    'Demolition, removal and post-demolition construction-waste services in Dubai: tile, stone and ceiling removal, strip-outs, wall, roof and building demolition, and waste collection.',
  locale: 'en_AE',
  city: 'Dubai',
  country: 'United Arab Emirates',
  countryCode: 'AE',
  ogImage: '/og.jpg',

  // OWNER TO PROVIDE. Leave as null until confirmed; nothing is shown or added to
  // structured data while a value is null.
  phone: null as string | null, // e.g. '+971 4 000 0000'
  email: null as string | null,
  whatsapp: null as string | null,
  address: null as null | {
    streetAddress: string;
    addressLocality: string;
    postalCode?: string;
  },
  openingHours: null as string[] | null, // e.g. ['Mo-Sa 08:00-18:00']
  sameAs: [] as string[], // social profile URLs, once they exist
};

export function absoluteUrl(path = '/') {
  return new URL(path, site.url).toString();
}
