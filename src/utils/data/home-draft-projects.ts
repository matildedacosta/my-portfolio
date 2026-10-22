// Projects for the home draft's Projects modal (the gallery wall), grouped
// by type — one frame per type. Kept separate from projects.ts so the live
// site's Projects section stays untouched. Copy is carried over from the
// live site for now; each type gets reworked (copy, photos) one at a time.

export const DEFAULT_PROJECT_IMAGE = '/home-draft-svgs/project-default-svg.svg';

export type ProjectStatus = 'live' | 'coming-soon';

export interface DraftProject {
  // Short, distinct name for the tab strip.
  tabLabel: string;
  company: string;
  title: string;
  description: string;
  image?: string;
  tech: string[];
  url?: string;
  status: ProjectStatus;
}

export interface ProjectGallery {
  label: string;
  frame: string;
  // Shown in a light strip under the project, e.g. why there are no images.
  disclaimer?: string;
  projects: DraftProject[];
}

export const PROJECT_GALLERIES: ProjectGallery[] = [
  {
    label: 'Marketing & Blogs',
    frame: 'marketing-blogs-frame-svg.svg',
    projects: [
      {
        tabLabel: 'Cashflowy · Marketing',
        company: 'Cashflowy',
        title: 'Marketing Website, Landing & Sales Pages',
        description:
          "Built Cashflowy's marketing website along with its landing, SEO and sales pages. Started in Framer, then led the migration to code and Lovable, and set up email flows with GoHighLevel and Loops alongside analytics with Framer, PostHog and Google Tag Manager.",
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
        status: 'live',
      },
      {
        tabLabel: 'Cashflowy · Blog',
        company: 'Cashflowy',
        title: 'Blog & Content Backoffice',
        description:
          "Built Cashflowy's blog along with a Sanity-powered backoffice, so the team can write, edit and publish articles on their own.",
        tech: ['Sanity', 'CMS', 'Blog', 'SEO'],
        status: 'live',
      },
    ],
  },
  {
    label: 'Personal Brands',
    frame: 'personal-brands-frame-svg.svg',
    projects: [
      {
        tabLabel: 'Amar Assim',
        company: 'Amar Assim',
        title: 'Artist Press & Music Site',
        description:
          'Designed and developed a promotional site for a music artist, handling the full process from visual design to deployment. Built with Next.js and pure CSS, with a focus on atmosphere and brand identity.',
        tech: ['Next.js', 'CSS', 'Design', 'Vercel', 'Responsive'],
        url: 'https://matilde-amar-assim.vercel.app',
        status: 'live',
      },
      {
        tabLabel: 'Matilde na Lua',
        company: 'Matilde na Lua',
        title: 'Singer-Songwriter Landing Page',
        description: 'A landing page for a singer-songwriter. More details coming soon.',
        tech: ['Landing Page', 'Responsive'],
        url: 'https://matildenalua.com/',
        status: 'live',
      },
      {
        tabLabel: 'LSquare',
        company: 'LSquare',
        title: 'Music Studio Landing Page',
        description:
          'Designed and developed a landing page for a music producer and score composer, translating a creative brief into a polished, brand-aligned site.',
        tech: ['Next.js', 'Design', 'Responsive'],
        status: 'coming-soon',
      },
      {
        tabLabel: 'RGBored',
        company: 'RGBored',
        title: 'Designer Portfolio',
        description:
          'A portfolio for a designer, with custom elements built from her own illustrations and brand identity.',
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
        company: 'Rauva',
        title: 'Fintech Mobile App',
        description:
          "Built and shipped new features for Rauva's React Native app, ensuring a consistent UI across iOS and Android. Took features from development through to App Store and Play Store releases, and presented demos to the wider team.",
        image: '/rauva-app.png',
        tech: ['React Native', 'StyleSheet', 'MobX', 'Product x Dev Collaboration'],
        url: 'https://apps.apple.com/pt/app/rauva-plataforma-empresarial/id6444049084',
        status: 'live',
      },
      {
        tabLabel: 'Rauva · CRM',
        company: 'Rauva',
        title: 'Fintech CRM Platform',
        description:
          'Kickstarted a fintech CRM from the ground up, establishing the frontend architecture using Atomic Design, separation of concerns, and a Facade pattern for API and error management. Worked closely with the product owner and backend engineer throughout.',
        image: '/rauva-site.png',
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
        company: 'TiJUBU',
        title: 'Personal & Professional Growth Platform',
        description:
          'Shipped complex features at pace alongside the PM, CEO and backend engineer — including data-driven dashboards and analytics components. Designed engineering-oriented Figma mockups to support a clean, scalable frontend build.',
        image: '/tijubu-photo.png',
        tech: ['Vite', 'CSS', 'D3', 'Figma'],
        url: 'https://tijubu.com/',
        status: 'live',
      },
      {
        tabLabel: 'Procimo · Data Platform',
        company: 'Procimo',
        title: 'Environmental Data Platform',
        description:
          'Led frontend development on an environmental data platform, collaborating with backend, product and design to define the technical approach. Implemented complex UI flows and data visualisations, underpinned by a custom frontend architecture I researched, documented and introduced to the team.',
        image: '/nature.jpg',
        tech: ['React', 'Chakra UI', 'Google Charts', 'Frontend Architecture', 'API Integration'],
        url: 'https://www.procimo.com/',
        status: 'live',
      },
      {
        tabLabel: 'Procimo · Components',
        company: 'Procimo',
        title: 'Component Library for Modern Backoffice',
        description:
          'Partnered with the product design team to translate a Figma design system into a production-ready component library. Structured using Atomic Design, TypeScript and clean code practices, documented and presented through a custom Storybook setup.',
        image: '/atomic.jpg',
        tech: ['React', 'Chakra UI', 'Storybook', 'Atomic Design', 'Design x Dev Collaboration'],
        url: 'https://www.procimo.com/',
        status: 'live',
      },
      {
        tabLabel: 'Procimo · Factory',
        company: 'Procimo',
        title: 'Factory Backoffice Platforms',
        description:
          'Developed multiple backoffice platforms for a factory environment. Collaborated with the client and team lead to scope a complex third-party door-tracking feature, and contributed to a real-time system for monitoring machine positioning and movement.',
        image: '/factory.jpg',
        tech: ['React', 'Chakra UI', 'Client Communication', 'Firebase', 'Real-time Systems'],
        url: 'https://www.procimo.com/',
        status: 'live',
      },
      {
        tabLabel: 'Rummo',
        company: 'Rummo',
        title: 'Rent-a-car Platform',
        description:
          'Integrated into a long-running, highly interdependent codebase, modernising legacy code and resolving complex technical issues while delivering new features. A test of adaptability, code reading skills and careful, considered engineering.',
        image: '/rummo.png',
        tech: ['React', 'TypeScript', 'Jest', 'Legacy Code', 'Code Review'],
        url: 'https://rummo.to/',
        status: 'live',
      },
    ],
  },
];
