export type Block = { type: 'p'; text: string } | { type: 'h2'; text: string } | { type: 'ul'; items: string[] };

export type Post = {
  slug: string;
  title: string;
  category: 'Planning' | 'Removal' | 'Demolition' | 'Construction waste';
  excerpt: string;
  image: string;
  imageAlt: string;
  /** OWNER TO PROVIDE: ISO date (YYYY-MM-DD). Posts without a date show no date and send none to search engines. */
  publishedAt: string | null;
  updatedAt?: string | null;
  relatedServices: string[];
  body: Block[];
};

export const categories = ['Planning', 'Removal', 'Demolition', 'Construction waste'] as const;

// Drafts written as general, practical guidance. The owner should review, edit or
// replace each article and set its publish date before launch.
export const posts: Post[] = [
  {
    slug: 'what-to-include-in-a-demolition-enquiry',
    title: 'What to include in a demolition enquiry',
    category: 'Planning',
    excerpt: 'The plain details that make a first conversation about demolition or removal quicker and more useful.',
    image: '/media/blog-enquiry.jpg',
    imageAlt: 'Architectural floor plan and pencils on a concrete surface',
    publishedAt: null,
    relatedServices: ['interior-demolition-and-strip-out', 'partial-and-complete-building-demolition', 'construction-waste-collection-transportation-disposal'],
    body: [
      { type: 'p', text: 'A clear enquiry makes the first conversation about a demolition or removal job quicker and more useful. You do not need drawings to start. A few plain details go a long way.' },
      { type: 'h2', text: 'Where the work is' },
      { type: 'p', text: 'Give the area or community in Dubai and the type of property: an apartment, a villa, an office, a shop or a whole building. Mention anything about access, such as work on an upper floor, in an occupied building, or on a site with little space for vehicles.' },
      { type: 'h2', text: 'What needs to come out' },
      { type: 'p', text: 'Describe what should be removed and, just as importantly, what should stay. “Remove the floor tiles in the kitchen and both bathrooms, keep the wall tiles” is far more useful than “tile removal”.' },
      { type: 'p', text: 'If you are not sure whether a wall is a partition or part of the structure, say so rather than guessing.' },
      { type: 'h2', text: 'How big the job is' },
      { type: 'p', text: 'Rough room sizes, floor areas or the number of rooms all help. If you have photos, mention it in your enquiry.' },
      { type: 'h2', text: 'What happens to the waste' },
      { type: 'p', text: 'Removal and demolition produce construction waste. Say whether you need it collected, transported and disposed of as well, or whether someone else is handling it.' },
      { type: 'h2', text: 'Timing' },
      { type: 'p', text: 'If you are working towards a handover, a fit-out start or a lease date, include it.' },
      { type: 'h2', text: 'A short checklist' },
      { type: 'ul', items: ['Location in Dubai and type of property', 'What comes out, and what stays', 'Approximate size of the area', 'Whether waste collection is needed', 'Any date you are working to'] },
    ],
  },
  {
    slug: 'strip-out-or-demolition',
    title: 'Strip-out or demolition: which does your project need?',
    category: 'Planning',
    excerpt: 'The difference between clearing an interior and taking down structure, and why it matters when you describe a job.',
    image: '/media/blog-stripout.jpg',
    imageAlt: 'View through a doorway from a stripped concrete interior to open sky',
    publishedAt: null,
    relatedServices: ['interior-demolition-and-strip-out', 'wall-and-partition-demolition', 'partial-and-complete-building-demolition'],
    body: [
      { type: 'p', text: 'The two words are often used loosely, but they describe different jobs. Using the right one in an enquiry saves time on both sides.' },
      { type: 'h2', text: 'A strip-out clears the inside' },
      { type: 'p', text: 'A strip-out removes what has been fitted inside a space: finishes, ceilings, partitions and fittings. The building itself stays. It is usually the first step before a refit or before a space is handed back.' },
      { type: 'h2', text: 'Demolition takes down structure' },
      { type: 'p', text: 'Demolition removes part of a building, such as a roof or a wing, or the whole structure. It changes the building rather than just emptying it.' },
      { type: 'h2', text: 'When a job is both' },
      { type: 'p', text: 'Many projects combine the two: an interior is stripped out, then selected walls or a roof come down. If that is your situation, describe each part separately.' },
      { type: 'h2', text: 'If you are not sure' },
      { type: 'p', text: 'Describe the end result you need, for example “an empty shell ready for a new fit-out” or “the rear extension removed”, and choose “Not sure yet” on the enquiry form.' },
    ],
  },
  {
    slug: 'before-marble-and-granite-come-up',
    title: 'Before marble and granite come up',
    category: 'Removal',
    excerpt: 'Questions worth settling before natural stone is removed: what is being replaced, what stays, and where the stone goes.',
    image: '/media/blog-marble.jpg',
    imageAlt: 'White marble tile meeting a strip of bare screed',
    publishedAt: null,
    relatedServices: ['marble-and-granite-removal', 'floor-and-wall-tile-removal', 'construction-waste-collection-transportation-disposal'],
    body: [
      { type: 'p', text: 'Marble and granite are heavy, durable and usually well bonded. A few decisions made before work starts make the job simpler to plan.' },
      { type: 'h2', text: 'What is being replaced?' },
      { type: 'p', text: 'Knowing what will go down afterwards helps define how far the removal needs to go and what condition the surface should be left in.' },
      { type: 'h2', text: 'What stays?' },
      { type: 'p', text: 'Stone often continues from one area into another, for example from a hallway into a living room. Mark clearly where removal stops.' },
      { type: 'h2', text: 'Floors, walls or both?' },
      { type: 'p', text: 'Stone on walls, stairs and thresholds is handled differently from floor slabs. List every surface involved.' },
      { type: 'h2', text: 'Where does the stone go?' },
      { type: 'p', text: 'Removed stone becomes construction waste. Decide early whether it should be collected and disposed of as part of the same job.' },
    ],
  },
  {
    slug: 'planning-for-construction-waste',
    title: 'Planning for construction waste before work starts',
    category: 'Construction waste',
    excerpt: 'Why it helps to decide early who collects, transports and disposes of the waste a demolition produces.',
    image: '/media/blog-waste.jpg',
    imageAlt: 'Small pile of broken concrete on a swept floor inside an empty building',
    publishedAt: null,
    relatedServices: ['construction-waste-collection-transportation-disposal', 'interior-demolition-and-strip-out', 'partial-and-complete-building-demolition'],
    body: [
      { type: 'p', text: 'Every removal or demolition job leaves material behind. Deciding how it will be handled before work starts avoids delays once it does.' },
      { type: 'h2', text: 'Decide who is responsible' },
      { type: 'p', text: 'The waste can be collected by the same team that carries out the demolition, or by someone else. Either way, agree it up front.' },
      { type: 'h2', text: 'Think about the site' },
      { type: 'p', text: 'Access, space for loading and building rules all affect how waste leaves a site. Mention anything you know about these in your enquiry.' },
      { type: 'h2', text: 'Give a rough idea of volume' },
      { type: 'p', text: 'A description of what is being removed, such as “three bathrooms of wall and floor tiles” or “a two-storey rear extension”, is enough to start the conversation.' },
      { type: 'h2', text: 'Set a date' },
      { type: 'p', text: 'If the site needs to be clear by a particular date, include it.' },
    ],
  },
  {
    slug: 'partial-demolition',
    title: 'Partial demolition: when part of a building stays',
    category: 'Demolition',
    excerpt: 'How to describe a job where some of a structure is kept and the rest comes down.',
    image: '/media/blog-partial.jpg',
    imageAlt: 'Concrete building with one wing removed beside an open, level plot',
    publishedAt: null,
    relatedServices: ['partial-and-complete-building-demolition', 'roof-demolition', 'construction-waste-collection-transportation-disposal'],
    body: [
      { type: 'p', text: 'Partial demolition removes one part of a building while the rest remains. Because something is being kept, the description of the job matters more than usual.' },
      { type: 'h2', text: 'Name what stays' },
      { type: 'p', text: 'Describe the part of the building that must remain, not just the part that is coming down.' },
      { type: 'h2', text: 'Describe the boundary' },
      { type: 'p', text: 'Where does the removed part meet the part that stays? A wall, a floor level or a column line? Drawings help if you have them.' },
      { type: 'h2', text: 'Say how the building is used' },
      { type: 'p', text: 'Tell us whether the remaining part will be occupied or in use while work is under way.' },
      { type: 'h2', text: 'Include the waste' },
      { type: 'p', text: 'Say whether construction waste collection, transportation and disposal should be part of the job.' },
    ],
  },
  {
    slug: 'taking-down-a-false-ceiling',
    title: 'Taking down a false ceiling during a refit',
    category: 'Removal',
    excerpt: 'What to think about when a false ceiling is removed as part of a wider interior project.',
    image: '/media/blog-ceiling.jpg',
    imageAlt: 'Exposed concrete ceiling slab with part of a suspended ceiling grid still in place',
    publishedAt: null,
    relatedServices: ['ceiling-and-false-ceiling-removal', 'interior-demolition-and-strip-out', 'wall-and-partition-demolition'],
    body: [
      { type: 'p', text: 'False ceilings are often one of the first things to come down in a refit. A little planning makes the rest of the work easier.' },
      { type: 'h2', text: 'All of it, or part of it?' },
      { type: 'p', text: 'Say whether the whole ceiling is being removed or only certain areas, and mark where removal stops.' },
      { type: 'h2', text: 'What is above it?' },
      { type: 'p', text: 'Mention anything you know about what sits above the ceiling, such as lighting, ducts or other services, and whether any of it should stay.' },
      { type: 'h2', text: 'What comes next?' },
      { type: 'p', text: 'If partitions, floors or other finishes are also being removed, describe the whole job so it can be planned together.' },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function readingMinutes(post: Post) {
  const words = post.body
    .map((b) => (b.type === 'ul' ? b.items.join(' ') : b.text))
    .join(' ')
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
