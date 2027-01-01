// Every URL the home page answers to. Each room (and each project/service
// inside one) is a real page so search engines can index it, with its own
// title and description, but they all render the same home page with that
// room's modal open. Used by the [[...path]] route, the sitemap, and to keep
// the tab title in sync as visitors move between rooms.

import { PROJECT_GALLERIES } from './home-projects';

export const SITE_URL = 'https://www.digitalcasa.pt';
export const SITE_NAME = 'Digital Casa';
export const HOME_TITLE = 'Digital Casa · Websites, Portfolios & Landing Pages by Matilde da Costa';

export const ROOM_SLUGS = [
  'about',
  'projects',
  'services',
  'how-it-works',
  'skills',
  'testimonials',
  'contact',
] as const;

export type RoomSlug = (typeof ROOM_SLUGS)[number];

// The drawers in the Services room: /services/<slug>.
export const SERVICE_PAGES = [
  {
    slug: 'landing-pages',
    title: 'Landing Pages & Marketing Sites',
    description:
      'Portfolios, landing pages and marketing websites built around what you want them to do: from scratch or from your design, migrated or optimised, with SEO and calls to action in mind.',
  },
  {
    slug: 'frontend',
    title: 'Frontend Development',
    description:
      'A frontend built to last: the foundation of a new React or Next.js project, or an extra pair of hands on one already underway. Documented as I go.',
  },
  {
    slug: 'audits',
    title: 'Frontend Audit & Action Plan',
    description:
      "A thorough diagnosis of your frontend: what's slowing development down, security risks and bug-prone areas, with a prioritised action plan backed by risk analysis.",
  },
] as const;

export type ServiceSlug = (typeof SERVICE_PAGES)[number]['slug'];

const ROOM_PAGES: Record<RoomSlug, { title: string; description: string }> = {
  about: {
    title: 'About Matilde da Costa',
    description:
      'Matilde da Costa is a freelance web developer in Lisbon. After 3+ years building web apps at startups, she now builds digital homes for businesses and creatives.',
  },
  projects: {
    title: 'Projects',
    description:
      'Marketing websites, blogs, artist sites, landing pages and web apps built by Matilde da Costa, for teams like Cashflowy, Rauva and Procimo.',
  },
  services: {
    title: 'Services',
    description:
      'Landing pages and marketing sites, frontend development, and frontend audits with an action plan. Fixed price or hourly, scoped together.',
  },
  skills: {
    title: 'Skills & Tools',
    description:
      'React, Next.js, TypeScript, Framer, Figma, Tailwind CSS, Sanity, Jest, Playwright, SEO and analytics: the tools Matilde da Costa works with.',
  },
  testimonials: {
    title: 'Testimonials',
    description:
      'What clients and teammates at Cashflowy, Rauva, Procimo, Daimler Truck and Sky Portugal say about working with Matilde da Costa.',
  },
  'how-it-works': {
    title: 'How it works',
    description:
      'From the first call to the keys: discovery, a clear proposal, the build with regular check-ins, and full delivery with documentation. For one project or ongoing work.',
  },
  contact: {
    title: 'Contact',
    description:
      'Tell me about your project. Freelance web development by Matilde da Costa, based in Lisbon and open to remote work. Replies within 24 hours.',
  },
};

export interface PageInfo {
  path: string;
  // Undefined for the home page, which keeps the site-wide title.
  title?: string;
  description?: string;
}

// Search results cut descriptions off around 160 characters.
function shorten(text: string, max = 158) {
  if (text.length <= max) return text;
  return `${text.slice(0, text.lastIndexOf(' ', max - 1))}…`;
}

const PROJECTS = PROJECT_GALLERIES.flatMap((gallery) => gallery.projects);

export const PAGES: PageInfo[] = [
  { path: '/' },
  ...ROOM_SLUGS.map((slug) => ({ path: `/${slug}`, ...ROOM_PAGES[slug] })),
  ...PROJECTS.map((project) => ({
    path: `/projects/${project.slug}`,
    title: `${project.company}: ${project.title}`,
    description: shorten(project.description),
  })),
  ...SERVICE_PAGES.map(({ slug, title, description }) => ({
    path: `/services/${slug}`,
    title,
    description,
  })),
];

export function getPage(path: string): PageInfo | undefined {
  return PAGES.find((page) => page.path === path);
}

// The link preview (Open Graph / X) image shared by every page.
export const PREVIEW_IMAGE = {
  url: '/og-image.jpg',
  width: 1200,
  height: 630,
  alt: 'Digital Casa: a digital home for your business. Websites, portfolios and landing pages.',
};
