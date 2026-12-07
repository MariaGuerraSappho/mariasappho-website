// High-resolution press photos. Each `slug` matches
// src/assets/press-photos/<slug>.jpg (display) and
// public/press/photos/maria-sappho-<slug>.jpg (download).
// Add a `credit` when the photographer is known; it shows under the photo.
export type PressPhoto = {
  slug: string;
  title: string;
  context: string;
  href?: string;
  alt: string;
  group: 'Instruments' | 'Piano' | 'Performance' | 'Installation and talks';
  credit?: string;
};

export const pressPhotos: PressPhoto[] = [
  {
    slug: 'sapphnetic-mirror-steel',
    title: 'Sapphnetic Mirror',
    context: 'Playing large steel sheets with Sapphnetic gloves',
    href: '/work/sapphnetic-mirror/',
    alt: 'Maria Sappho kneeling over a large steel sheet wearing long black gloves and a green headscarf, in a white curtained room',
    group: 'Instruments',
  },
  {
    slug: 'sapphnetic-mirror-gloves',
    title: 'Sapphnetic Mirror',
    context: 'Sapphnetics for large steel',
    href: '/work/sapphnetic-mirror/',
    alt: 'Maria Sappho crouching beside a curling steel sheet, wearing Sapphnetic gloves',
    group: 'Instruments',
  },
  {
    slug: 'the-lesson-strings',
    title: 'The Lesson',
    context: 'Inside the active string web built with Colin Frank, Brutalust',
    href: '/work/the-lesson/',
    alt: 'Black and white photo of Maria Sappho in white, leaning into a web of taut white strings',
    group: 'Instruments',
  },
  {
    slug: 'instrument-workshop',
    title: 'In the workshop',
    context: 'Building instruments',
    href: '/work/mush-harps/',
    alt: 'Maria Sappho smiling in a woodworking workshop, with wood shavings on the bench and tools on the shelves behind',
    group: 'Instruments',
  },
  {
    slug: 'inside-the-piano',
    title: 'Inside the piano',
    context: 'Playing the strings with mallets and balls',
    href: '/work/sapphnetic-piano/',
    alt: 'Maria Sappho leaning into an open grand piano, playing the strings with mallets and balls',
    group: 'Piano',
  },
  {
    slug: 'symmetrical-piano',
    title: 'The Symmetrical Piano',
    context: 'At the Steinway',
    href: '/work/the-symmetrical-piano/',
    alt: 'Maria Sappho in a yellow dress playing a Steinway grand piano on a concert stage',
    group: 'Piano',
  },
  {
    slug: 'silhouette-performance',
    title: 'The abusers of power united will never be defeated',
    context: 'Noisebringers, Electric Spring 2020',
    href: '/work/the-abusers-of-power-united-will-never-be-defeated/',
    alt: 'Silhouette of Maria Sappho with raised arms against a lit blue curtain on a dark stage',
    group: 'Performance',
  },
  {
    slug: 'teaching-with-instruments',
    title: 'Improvising and Composing with Non-Humans',
    context: 'Workshop, hcmf// 2022',
    href: '/work/improvising-and-composing-with-non-humans/',
    alt: 'Maria Sappho leading a workshop, surrounded by handmade instruments, with the audience in the foreground',
    group: 'Installation and talks',
  },
  {
    slug: 'panel-fakugesi',
    title: 'Until AI Communities Exist',
    context: "Panel, Fak'ugesi Festival, Johannesburg 2024",
    href: '/work/fakugesi/',
    alt: "Maria Sappho speaking on a panel at the Fak'ugesi Festival, seated between two other panellists",
    group: 'Installation and talks',
  },
];
