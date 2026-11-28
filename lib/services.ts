export type ServiceGroup = 'removal' | 'demolition' | 'waste';

export type Service = {
  slug: string;
  name: string;
  /** Short form for the <title> tag, kept under ~45 characters. */
  shortName: string;
  group: ServiceGroup;
  summary: string;
  body: string[];
  enquiry: string[];
  related: string[];
  image: string;
  imageAlt: string;
};

export const groups: { key: ServiceGroup; label: string }[] = [
  { key: 'removal', label: 'Removal' },
  { key: 'demolition', label: 'Demolition' },
  { key: 'waste', label: 'Construction waste' },
];

// Service names are as supplied by the owner. Descriptions are deliberately general:
// add confirmed operational detail only when the owner provides it.
export const services: Service[] = [
  {
    slug: 'floor-and-wall-tile-removal',
    name: 'Floor and wall tile removal',
    shortName: 'Floor and Wall Tile Removal',
    group: 'removal',
    summary: 'Taking up floor tiles and stripping wall tiling where finishes are being replaced.',
    body: [
      'Tile removal clears old floor and wall finishes so that a space can be retiled, refinished or reworked. It can cover a single room, such as a kitchen or bathroom, or a whole property.',
      'The scope is set by the project: some jobs remove every tile, others take out selected areas and leave the rest in place.',
    ],
    enquiry: [
      'Where the property is in Dubai',
      'Which rooms or areas are involved',
      'Whether floor tiles, wall tiles or both need removing',
      'Whether you also need the waste collected',
    ],
    related: ['marble-and-granite-removal', 'interior-demolition-and-strip-out', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-tile.jpg',
    imageAlt: 'Wall with a section of white ceramic tiles removed, showing the rendered surface beneath',
  },
  {
    slug: 'marble-and-granite-removal',
    name: 'Marble and granite removal',
    shortName: 'Marble and Granite Removal',
    group: 'removal',
    summary: 'Removing marble and granite from floors, walls and other surfaces.',
    body: [
      'Natural stone is heavy and usually firmly bonded, so its removal is planned as a job in its own right. Marble and granite can be taken out of floors, walls, stairs and other surfaces.',
      'It is common to remove stone in some areas and keep it in others. Being clear about what stays makes the work easier to plan.',
    ],
    enquiry: [
      'Where the stone is and roughly how much of it there is',
      'Whether it is on floors, walls or other surfaces',
      'Anything that must stay in place',
      'Whether you also need the waste collected',
    ],
    related: ['floor-and-wall-tile-removal', 'interior-demolition-and-strip-out', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-granite.jpg',
    imageAlt: 'Dark granite floor slabs lifted along a straight edge, exposing the screed below',
  },
  {
    slug: 'ceiling-and-false-ceiling-removal',
    name: 'Ceiling and false ceiling removal',
    shortName: 'Ceiling and False Ceiling Removal',
    group: 'removal',
    summary: 'Taking down ceilings and false ceiling systems during a refit or before wider interior work.',
    body: [
      'Ceiling removal takes down suspended or false ceilings, and other ceiling finishes, to open up the space above or prepare for a new layout.',
      'It is often the first step of a wider refit and is frequently combined with partition demolition or a full strip-out.',
    ],
    enquiry: [
      'Where the property is in Dubai',
      'The type of ceiling and the areas involved',
      'Whether the whole ceiling or only part of it is coming down',
      'Whether you also need the waste collected',
    ],
    related: ['wall-and-partition-demolition', 'interior-demolition-and-strip-out', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-ceiling.jpg',
    imageAlt: 'Looking up at an office ceiling with part of the suspended ceiling removed, exposing services above',
  },
  {
    slug: 'roof-demolition',
    name: 'Roof demolition',
    shortName: 'Roof Demolition',
    group: 'demolition',
    summary: 'Demolishing roof structures, on their own or as part of a larger demolition.',
    body: [
      'Roof demolition removes all or part of a roof structure. It can be a job on its own, for example ahead of a rebuild or extension, or part of a larger demolition.',
      'Describing the roof, the building it sits on and what should remain helps shape the work from the start.',
    ],
    enquiry: [
      'Where the building is in Dubai',
      'The type of building and roof',
      'Whether all or part of the roof is coming down',
      'Whether you also need the waste collected',
    ],
    related: ['partial-and-complete-building-demolition', 'wall-and-partition-demolition', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-roof.jpg',
    imageAlt: 'Flat concrete roof partly removed, with the Dubai skyline in the distance',
  },
  {
    slug: 'wall-and-partition-demolition',
    name: 'Wall and partition demolition',
    shortName: 'Wall and Partition Demolition',
    group: 'demolition',
    summary: 'Taking down walls and internal partitions to open up or reconfigure a space.',
    body: [
      'Wall and partition demolition removes internal walls and partitions so that a space can be opened up or laid out differently.',
      'If you are unsure whether a wall is a partition or part of the structure, say so in your enquiry rather than guessing.',
    ],
    enquiry: [
      'Where the property is in Dubai',
      'Which walls or partitions are involved',
      'What the walls are made of, if you know',
      'Whether you also need the waste collected',
    ],
    related: ['interior-demolition-and-strip-out', 'ceiling-and-false-ceiling-removal', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-partition.jpg',
    imageAlt: 'Open office floor where internal partitions have been taken down',
  },
  {
    slug: 'interior-demolition-and-strip-out',
    name: 'Interior demolition and strip-out',
    shortName: 'Interior Demolition and Strip-Out',
    group: 'demolition',
    summary: 'Clearing an interior back to the level the next stage of work needs.',
    body: [
      'A strip-out removes what is inside a space so that it can be refitted, reconfigured or handed back. The extent is set by the project: it can be limited to a few elements or take in the whole interior.',
      'It is often paired with ceiling removal, wall and partition demolition, and construction waste collection.',
    ],
    enquiry: [
      'Where the property is in Dubai, and what kind of property it is',
      'Which areas are involved',
      'What needs to come out, and what should stay',
      'Whether you also need the waste cleared',
      'Any date you are working to',
    ],
    related: ['ceiling-and-false-ceiling-removal', 'wall-and-partition-demolition', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-stripout.jpg',
    imageAlt: 'Interior stripped back to bare concrete walls, floor and ceiling',
  },
  {
    slug: 'partial-and-complete-building-demolition',
    name: 'Partial and complete building demolition',
    shortName: 'Building Demolition',
    group: 'demolition',
    summary: 'Demolishing part of a building, or the whole structure.',
    body: [
      'Building demolition covers taking down part of a structure, such as a wing or an extension, or the whole building.',
      'For partial demolition, the most useful detail is a clear description of what stays and what goes.',
    ],
    enquiry: [
      'Where the building is in Dubai',
      'The type and size of the building',
      'Whether part or all of it is coming down',
      'Whether you also need the waste collected',
    ],
    related: ['roof-demolition', 'wall-and-partition-demolition', 'construction-waste-collection-transportation-disposal'],
    image: '/media/svc-building.jpg',
    imageAlt: 'Concrete building frame standing on a cleared plot with the Dubai skyline behind',
  },
  {
    slug: 'construction-waste-collection-transportation-disposal',
    name: 'Post-demolition construction waste collection, transportation and disposal',
    shortName: 'Construction Waste Collection and Disposal',
    group: 'waste',
    summary: 'Collecting the construction waste left after demolition, taking it off site and disposing of it.',
    body: [
      'Demolition and removal work produces construction waste. This service collects that waste, transports it away from the site and disposes of it.',
      'It can be arranged together with any of the removal or demolition services, so one enquiry covers both the work and what it leaves behind.',
    ],
    enquiry: [
      'Where the site is in Dubai',
      'What kind of waste there is and roughly how much',
      'Whether the demolition is also part of the job',
      'Any date the site needs to be clear by',
    ],
    related: ['interior-demolition-and-strip-out', 'partial-and-complete-building-demolition', 'roof-demolition'],
    image: '/media/svc-waste.jpg',
    imageAlt: 'Sorted piles of broken concrete on a cleared, level site',
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function servicesInGroup(group: ServiceGroup) {
  return services.filter((s) => s.group === group);
}
