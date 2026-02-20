'use client';

// Project categories
export const PROJECT_CATEGORIES = [
  'All Projects',
  'Landing Pages',
  'SaaS & Web Apps',
  'Dashboards & Analytics',
  'Backoffice & Internal Tools',
  'Design Systems',
] as const;

export type ProjectCategory = typeof PROJECT_CATEGORIES[number];

// Project interface
export interface Project {
  title: string;
  company: string;
  description: string;
  image: string;
  tech: string[];
  categories: string[];
  url: string;
}

export const projects: Project[] = [
  {
    title: 'Artist Press & Music Site',
    company: 'Amar Assim',
    description:
      'Designed and developed a promotional site for a music artist, handling the full process from visual design to deployment. Built with Next.js and pure CSS, with a focus on atmosphere and brand identity.',
    image: '/amar-assim.png',
    tech: ['Next.js', 'CSS', 'Design', 'Vercel', 'Responsive'],
    categories: ['Landing Pages'],
    url: 'https://matilde-amar-assim.vercel.app',
  },
  {
    title: 'Music Studio Landing Page',
    company: 'LSquare',
    description:
      'Designed and developed a landing page for a music producer and score composer, translating a creative brief into a polished, brand-aligned site.',
    image: '/lsquare.png',
    tech: ['Next.js', 'Design', 'Responsive'],
    categories: ['Landing Pages'],
    url: '',
  },
  {
    title: 'Personal Trainer & Athlete Portfolio',
    company: 'Personal Project',
    description:
      'Designed and developed a personal site for a professional trainer and ex-athlete, combining portfolio and service presentation in a clean, performance-focused layout.',
    image: '/pt-trainer.png',
    tech: ['Next.js', 'Design', 'Responsive'],
    categories: ['Landing Pages'],
    url: '',
  },
  {
    title: 'Fintech Mobile App',
    company: 'Rauva',
    description:
      "Built and shipped new features for Rauva's React Native app, ensuring a consistent UI across iOS and Android. Took features from development through to App Store and Play Store releases, and presented demos to the wider team.",
    image: '/rauva-app.png',
    tech: ['React Native', 'StyleSheet', 'MobX', 'Product x Dev Collaboration'],
    categories: ['SaaS & Web Apps'],
    url: 'https://apps.apple.com/pt/app/rauva-plataforma-empresarial/id6444049084',
  },
  {
    title: 'Fintech CRM Platform',
    company: 'Rauva',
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
    categories: ['SaaS & Web Apps', 'Backoffice & Internal Tools'],
    url: 'https://get.rauva.com/home/',
  },
  {
    title: 'Personal & Professional Growth Platform',
    company: 'TiJUBU',
    description:
      'Shipped complex features at pace alongside the PM, CEO and backend engineer — including data-driven dashboards and analytics components. Designed engineering-oriented Figma mockups to support a clean, scalable frontend build.',
    image: '/tijubu-photo.png',
    tech: ['Vite', 'CSS', 'D3', 'Figma'],
    categories: ['SaaS & Web Apps', 'Dashboards & Analytics'],
    url: 'https://tijubu.com/',
  },
  {
    title: 'Environmental Data Platform',
    company: 'Procimo',
    description:
      'Led frontend development on an environmental data platform, collaborating with backend, product and design to define the technical approach. Implemented complex UI flows and data visualisations, underpinned by a custom frontend architecture I researched, documented and introduced to the team.',
    image: '/nature.jpg',
    tech: ['React', 'Chakra UI', 'Google Charts', 'Frontend Architecture', 'API Integration'],
    categories: ['Dashboards & Analytics', 'Backoffice & Internal Tools'],
    url: 'https://www.procimo.com/',
  },
  {
    title: 'Component Library for Modern Backoffice',
    company: 'Procimo',
    description:
      'Partnered with the product design team to translate a Figma design system into a production-ready component library. Structured using Atomic Design, TypeScript and clean code practices, documented and presented through a custom Storybook setup.',
    image: '/atomic.jpg',
    tech: ['React', 'Chakra UI', 'Storybook', 'Atomic Design', 'Design x Dev Collaboration'],
    categories: ['Design Systems'],
    url: 'https://www.procimo.com/',
  },
  {
    title: 'Factory Backoffice Platforms',
    company: 'Procimo',
    description:
      'Developed multiple backoffice platforms for a factory environment. Collaborated with the client and team lead to scope a complex third-party door-tracking feature, and contributed to a real-time system for monitoring machine positioning and movement.',
    image: '/factory.jpg',
    tech: ['React', 'Chakra UI', 'Client Communication', 'Firebase', 'Real-time Systems'],
    categories: ['Backoffice & Internal Tools'],
    url: 'https://www.procimo.com/',
  },
  {
    title: 'Rent-a-car Platform',
    company: 'Rummo',
    description:
      'Integrated into a long-running, highly interdependent codebase, modernising legacy code and resolving complex technical issues while delivering new features. A test of adaptability, code reading skills and careful, considered engineering.',
    image: '/rummo.png',
    tech: ['React', 'TypeScript', 'Jest', 'Legacy Code', 'Code Review'],
    categories: ['SaaS & Web Apps'],
    url: 'https://rummo.to/',
  },
];
