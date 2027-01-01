// Projects for the home page's Projects modal (the gallery wall), grouped
// by type — one frame per type. Separate from projects.ts, which the
// archived home page still uses. Copy was carried over from the previous
// site; each type gets reworked (copy, photos) one at a time.

export const DEFAULT_PROJECT_IMAGE = '/home-svgs/project-default-svg.svg';

export type ProjectStatus = 'live' | 'coming-soon';

export interface ProjectImage {
  src: string;
  alt: string;
  // A screen recording instead of a screenshot; shown with player controls.
  video?: {
    poster?: string;
  };
}

export interface HomeProject {
  // Short, distinct name for the tab strip.
  tabLabel: string;
  // The project's URL: /projects/<slug>.
  slug: string;
  company: string;
  title: string;
  description: string;
  // Shown as a carousel; projects without any fall back to the default image.
  images?: ProjectImage[];
  tech: string[];
  url?: string;
  status: ProjectStatus;
  // Shown in a light strip under the project, e.g. parts that can't be shown.
  note?: string;
}

export interface ProjectGallery {
  label: string;
  frame: string;
  // Shown in a light strip under the project, e.g. why there are no images.
  disclaimer?: string;
  projects: HomeProject[];
}

export const PROJECT_GALLERIES: ProjectGallery[] = [
  {
    label: 'Marketing & Blogs',
    frame: 'marketing-blogs-frame-svg.svg',
    projects: [
      {
        tabLabel: 'Cashflowy · Marketing',
        slug: 'cashflowy-marketing',
        company: 'Cashflowy',
        title: 'Marketing Website, SEO & Sales Pages',
        description:
          "Built and grew Cashflowy's marketing website, from landing and sales pages to pricing, customer stories and SEO resources like their accounting glossary. Started in Framer, then led the migration to code and Lovable, and connected email flows (GoHighLevel, Loops) and analytics (Framer, PostHog, Google Tag Manager) so the team can see what's working.",
        images: [
          {
            src: '/projects/cashflowy/cashflowy-integrations.jpg',
            alt: 'Cashflowy landing page: Connect your bank. See your numbers. Start today.',
          },
          {
            src: '/projects/cashflowy/cashflowy-glossary.jpg',
            alt: 'Cashflowy accounting glossary, an SEO resource page',
          },
          {
            src: '/projects/cashflowy/cashflowy-customer-stories.jpg',
            alt: 'Cashflowy customer success stories page',
          },
          {
            src: '/projects/cashflowy/cashflowy-pricing.jpg',
            alt: 'Cashflowy pricing page: One plan. No surprises.',
          },
        ],
        tech: [
          'Framer',
          'Lovable',
          'Website Migration',
          'SEO',
          'GoHighLevel',
          'Loops',
          'PostHog',
          'Google Tag Manager',
        ],
        url: 'https://cashflowy.ai',
        status: 'live',
      },
      {
        tabLabel: 'Cashflowy · Blog',
        slug: 'cashflowy-blog',
        company: 'Cashflowy',
        title: 'Blog & Content Backoffice',
        description:
          "Built Cashflowy's blog, with search, topic filters, FAQs and related reads, plus the Sanity backoffice the team uses to publish on their own.",
        images: [
          {
            src: '/projects/cashflowy/cashflowy-blog-index.jpg',
            alt: 'Cashflowy blog page with search and topic filters',
          },
          {
            src: '/projects/cashflowy/cashflowy-blog-article.jpg',
            alt: 'Cashflowy blog article with category, title and author byline',
          },
          {
            src: '/projects/cashflowy/cashflowy-blog-faq.jpg',
            alt: 'Frequently asked questions section at the end of a Cashflowy article',
          },
          {
            src: '/projects/cashflowy/cashflowy-blog-keep-reading.jpg',
            alt: 'Keep reading section with related Cashflowy articles',
          },
        ],
        tech: ['Sanity', 'CMS', 'Blog', 'SEO'],
        url: 'https://cashflowy.ai/blog',
        status: 'live',
        note: "The Sanity backoffice is private, so it isn't pictured here.",
      },
    ],
  },
  {
    label: 'Personal Brands',
    frame: 'personal-brands-frame-svg.svg',
    projects: [
      {
        tabLabel: 'Matilde na Lua',
        slug: 'matilde-na-lua',
        company: 'Matilde na Lua',
        title: 'Singer-Songwriter Landing Page',
        description: 'A landing page for a singer-songwriter. More details coming soon.',
        images: [
          {
            src: '/projects/matilde-na-lua/matilde-na-lua-home.jpg',
            alt: 'Matilde na Lua home page with a full-screen photo of the singer in a pine forest and the logo',
          },
          {
            src: '/projects/matilde-na-lua/matilde-na-lua-tour.mp4',
            alt: 'Screen recording scrolling through the Matilde na Lua website',
            video: {
              poster: '/projects/matilde-na-lua/matilde-na-lua-home.jpg',
            },
          },
        ],
        tech: ['Landing Page', 'Responsive'],
        url: 'https://matildenalua.com/',
        status: 'live',
      },
      {
        tabLabel: 'LSquare',
        slug: 'lsquare',
        company: 'LSquare',
        title: 'Music Studio Landing Page',
        description:
          'Designed and developed a landing page for a music producer and score composer, translating a creative brief into a polished, brand-aligned site.',
        images: [
          {
            src: '/projects/lsquare/lsquare-home.jpg',
            alt: 'LSquare home page: Music with intention. Songwriting, production and scoring for artists and filmmakers.',
          },
          {
            src: '/projects/lsquare/lsquare-tour.mp4',
            alt: 'Screen recording scrolling through the LSquare website',
            video: { poster: '/projects/lsquare/lsquare-home.jpg' },
          },
        ],
        tech: ['Next.js', 'Design', 'Responsive'],
        status: 'coming-soon',
      },
      {
        tabLabel: 'Amar Assim',
        slug: 'amar-assim',
        company: 'Amar Assim',
        title: 'Artist Press & Music Site',
        description:
          'Designed and developed a promotional site for a music artist, handling the full process from visual design to deployment. Built with Next.js and pure CSS, with a focus on atmosphere and brand identity.',
        images: [
          {
            src: '/projects/amar-assim/amar-assim-home.jpg',
            alt: 'Amar Assim home page: cover photo, song title and links to the song, credits and images',
          },
          {
            src: '/projects/amar-assim/amar-assim-song.jpg',
            alt: 'Amar Assim "A canção" modal with an audio player and the lyrics',
          },
        ],
        tech: ['Next.js', 'CSS', 'Design', 'Vercel', 'Responsive'],
        url: 'https://matilde-amar-assim.vercel.app',
        status: 'live',
      },
      {
        tabLabel: 'RGBored',
        slug: 'rgbored',
        company: 'RGBored',
        title: 'Designer Portfolio',
        description:
          "A portfolio for a designer, with custom elements built from her own illustrations and brand identity. It's still in the works, so here's a peek at the first build and the wireframes.",
        images: [
          {
            src: '/projects/rgbored/rgbored-project-hub.jpg',
            alt: 'RGBored work in progress: header and Project Hub section',
          },
          {
            src: '/projects/rgbored/rgbored-out-and-about.jpg',
            alt: 'RGBored work in progress: Out & About events carousel and footer',
          },
          {
            src: '/projects/rgbored/rgbored-wireframes.jpg',
            alt: 'RGBored wireframes for the home, Project Hub, category and Story pages',
          },
        ],
        tech: ['Custom Illustrations', 'Brand Identity', 'Responsive'],
        status: 'coming-soon',
      },
    ],
  },
  {
    label: 'Apps & Platforms',
    frame: 'apps-platforms-frame-svg.svg',
    disclaimer:
      "Images here are limited: a lot of this work lives behind closed doors (logins and confidentiality agreements). I'm always happy to tell you more about it on a call.",
    projects: [
      {
        tabLabel: 'Rauva · App',
        slug: 'rauva-app',
        company: 'Rauva',
        title: 'Fintech Mobile App',
        description:
          "Built and shipped new features for Rauva's React Native app, ensuring a consistent UI across iOS and Android. Took features from development through to App Store and Play Store releases, and presented demos to the wider team.",
        images: [{ src: '/rauva-app.png', alt: 'Fintech Mobile App screenshot' }],
        tech: ['React Native', 'StyleSheet', 'MobX', 'Product x Dev Collaboration'],
        url: 'https://apps.apple.com/pt/app/rauva-plataforma-empresarial/id6444049084',
        status: 'live',
      },
      {
        tabLabel: 'Rauva · CRM',
        slug: 'rauva-crm',
        company: 'Rauva',
        title: 'Fintech CRM Platform',
        description:
          'Kickstarted a fintech CRM from the ground up, establishing the frontend architecture using Atomic Design, separation of concerns, and a Facade pattern for API and error management. Worked closely with the product owner and backend engineer throughout.',
        images: [{ src: '/rauva-site.png', alt: 'Fintech CRM Platform screenshot' }],
        tech: [
          'Next.js',
          'TailwindCSS',
          'State Management',
          'Error Handling Architecture',
          'API Integration',
          'Playwright',
        ],
        url: 'https://get.rauva.com/home/',
        status: 'live',
      },
      {
        tabLabel: 'TiJUBU',
        slug: 'tijubu',
        company: 'TiJUBU',
        title: 'Personal & Professional Growth Platform',
        description:
          'Shipped complex features at pace alongside the PM, CEO and backend engineer — including data-driven dashboards and analytics components. Designed engineering-oriented Figma mockups to support a clean, scalable frontend build.',
        images: [{ src: '/tijubu-photo.png', alt: 'Personal & Professional Growth Platform screenshot' }],
        tech: ['Vite', 'CSS', 'D3', 'Figma'],
        url: 'https://tijubu.com/',
        status: 'live',
      },
      {
        tabLabel: 'Procimo · Data Platform',
        slug: 'procimo-data-platform',
        company: 'Procimo',
        title: 'Environmental Data Platform',
        description:
          'Led frontend development on an environmental data platform, collaborating with backend, product and design to define the technical approach. Implemented complex UI flows and data visualisations, underpinned by a custom frontend architecture I researched, documented and introduced to the team.',
        images: [{ src: '/nature.jpg', alt: 'Environmental Data Platform screenshot' }],
        tech: ['React', 'Chakra UI', 'Google Charts', 'Frontend Architecture', 'API Integration'],
        url: 'https://www.procimo.com/',
        status: 'live',
      },
      {
        tabLabel: 'Procimo · Components',
        slug: 'procimo-components',
        company: 'Procimo',
        title: 'Component Library for Modern Backoffice',
        description:
          'Partnered with the product design team to translate a Figma design system into a production-ready component library. Structured using Atomic Design, TypeScript and clean code practices, documented and presented through a custom Storybook setup.',
        images: [{ src: '/atomic.jpg', alt: 'Component Library for Modern Backoffice screenshot' }],
        tech: ['React', 'Chakra UI', 'Storybook', 'Atomic Design', 'Design x Dev Collaboration'],
        url: 'https://www.procimo.com/',
        status: 'live',
      },
      {
        tabLabel: 'Procimo · Factory',
        slug: 'procimo-factory',
        company: 'Procimo',
        title: 'Factory Backoffice Platforms',
        description:
          'Developed multiple backoffice platforms for a factory environment. Collaborated with the client and team lead to scope a complex third-party door-tracking feature, and contributed to a real-time system for monitoring machine positioning and movement.',
        images: [{ src: '/factory.jpg', alt: 'Factory Backoffice Platforms screenshot' }],
        tech: ['React', 'Chakra UI', 'Client Communication', 'Firebase', 'Real-time Systems'],
        url: 'https://www.procimo.com/',
        status: 'live',
      },
      {
        tabLabel: 'Rummo',
        slug: 'rummo',
        company: 'Rummo',
        title: 'Rent-a-car Platform',
        description:
          'Integrated into a long-running, highly interdependent codebase, modernising legacy code and resolving complex technical issues while delivering new features. A test of adaptability, code reading skills and careful, considered engineering.',
        images: [{ src: '/rummo.png', alt: 'Rent-a-car Platform screenshot' }],
        tech: ['React', 'TypeScript', 'Jest', 'Legacy Code', 'Code Review'],
        url: 'https://rummo.to/',
        status: 'live',
      },
    ],
  },
];
