export type Area = {
  slug: string;
  name: string;
  group: string;
  /**
   * OWNER TO PROVIDE: a short paragraph unique to this area. Pages that differ only by
   * the area name are treated as thin content by search engines, so fill these in.
   */
  intro?: string;
};

const raw: [string, string[]][] = [
  ['Old Dubai and the Creek', ['Deira', 'Bur Dubai', 'Al Karama', 'Oud Metha', 'Al Garhoud', 'Al Qusais', 'Mirdif']],
  ['City centre', ['Downtown Dubai', 'Business Bay', 'DIFC', 'Al Jaddaf', 'Jumeirah', 'Umm Suqeim']],
  ['Marina and coast', ['Dubai Marina', 'Jumeirah Beach Residence', 'Palm Jumeirah', 'Jumeirah Lake Towers', 'Al Sufouh', 'Al Barsha']],
  [
    'Residential communities',
    ['Dubai Hills Estate', 'Arabian Ranches', 'Jumeirah Village Circle', 'Motor City', 'Dubai Sports City', 'The Springs', 'DAMAC Hills', 'Al Furjan', 'Dubai Silicon Oasis'],
  ],
  ['Industrial and logistics', ['Al Quoz', 'Jebel Ali', 'Dubai Investments Park', 'Ras Al Khor', 'Dubai South']],
];

export const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const areaGroups = raw.map(([name]) => name);

export const areas: Area[] = raw.flatMap(([group, names]) => names.map((name) => ({ slug: slugify(name), name, group })));

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}

/** Other areas in the same group, used for "Nearby areas" links. */
export function nearbyAreas(area: Area, count = 3) {
  const same = areas.filter((a) => a.group === area.group && a.slug !== area.slug);
  const k = areas.findIndex((a) => a.slug === area.slug) % Math.max(same.length, 1);
  return same.slice(k).concat(same.slice(0, k)).slice(0, count);
}
