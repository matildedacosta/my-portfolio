// Project categories
export const PROJECT_CATEGORIES = [
  'All Projects',
  'SaaS & Web Apps',
  'Mobile Apps',
  'Dashboards & Analytics',
  'Design Systems',
  'Enterprise Tools',
] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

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

/* TODO: Add "check here" button to see the project or confidential projects */

// Projects data with interface
export const projects: Project[] = [
  {
    title: 'Fintech Mobile App',
    company: 'Rauva',
    description:
      'Developed new features for a React Native mobile application, implementing platform-consistent UI for iOS and Android. Deployed feature releases to the Apple App Store and Google Play Store, and presented development demos across the company.',
    image: '/rauva-app.png',
    tech: [
      'ReactNative',
      'StyleSheet',
      'MobX',
      'Form validation',
      'Product x Dev Collaboration',
      'Agile Methodologies',
    ],
    categories: ['Mobile Apps', 'SaaS & Web Apps'],
    url: 'https://apps.apple.com/pt/app/rauva-plataforma-empresarial/id6444049084',
  },
  {
    title: 'Fintech CRM Platform',
    company: 'Rauva',
    description:
      "Kickstarted the development of a fintech CRM system, implementing a structured frontend architecture using separation of concerns, Atomic Design, clean code practices, and a Facade pattern for API orchestration and error management. Worked closely with the product owner and backend engineer throughout the product's development.",
    image: '/rauva-site.png',
    tech: [
      'Next.js',
      'TailwindCSS',
      'State Management',
      'Error Handling Architecture',
      'API Integration',
      'Playwright',
    ],
    categories: ['SaaS & Web Apps', 'Enterprise Tools'],
    url: 'https://get.rauva.com/home/',
  },
  {
    title: 'Personal & Professional Growth Platform',
    company: 'TiJUBU',
    description:
      'Collaborated with the Product Manager, CEO, and backend engineer to ship complex features at a rapid pace, including data-driven dashboards and analytic components. Leveraged AI tools for planning and iterative implementation while retaining full control over architecture, logic, and verification. Designed engineering-oriented Figma mockups with precise layout systems, spacing rules, and component structure to support a clean and scalable frontend build.',
    image: '/tijubu-photo.png',
    tech: ['Vite', 'CSS', 'D3', 'Fast-paced', 'Framer', 'Figma'],
    categories: ['SaaS & Web Apps', 'Dashboards & Analytics'],
    url: 'https://tijubu.com/',
  },
  {
    title: 'Environmental Project',
    company: 'Procimo',
    description:
      'Led frontend development, collaborating closely with backend, product, and design to scope and specify the technical approach. Implemented complex UI flows and data visualizations using Google Charts and Chakra UI, supported by a custom frontend architecture I researched, documented, and introduced to the team.',
    image: '/nature.jpg',
    tech: ['React', 'Chakra UI', 'Design System', 'Frontend Architecture', 'API Integration'],
    categories: ['Dashboards & Analytics', 'Enterprise Tools'],
    url: 'https://www.procimo.com/',
  },
  {
    title: 'Component Library for Modern Backoffice',
    company: 'Procimo',
    description:
      'Partnered with the product design team to convert a Figma design system into a production-ready component library, structuring the system with Atomic Design, TypeScript, and clean code best practices, and presenting it through a custom Storybook setup.',
    image: '/atomic.jpg',
    tech: ['React', 'Chakra UI', 'Storybook', 'Atomic Design', 'Design x Dev Collaboration'],
    categories: ['Design Systems'],
    url: 'https://www.procimo.com/',
  },
  {
    title: 'Factory backoffice platforms',
    company: 'Procimo',
    description:
      'Developed multiple back-office frontend platforms for a factory environment, collaborated with the client and team lead to scope and specify a complex third-party door-tracking feature, and contributed to a real-time system for monitoring machine positioning and movement.',
    image: '/factory.jpg',
    tech: ['React', 'Chakra UI', 'Client Communication', 'Copy translation', 'Firebase', 'Jira'],
    categories: ['Enterprise Tools'],
    url: 'https://www.procimo.com/',
  },
  {
    title: 'Rent-a-car Platform',
    company: 'Rummo',
    description:
      'Integrated into a long-running project, where I modernised legacy code, resolved complex technical issues, and built new features within a dense and highly interdependent codebase.',
    image: '/rummo.png',
    tech: ['React', 'TypeScript', 'Jest', 'Legacy code', 'Responsive', 'Notion'],
    categories: ['SaaS & Web Apps'],
    url: 'https://rummo.to/',
  },
  /* {
    title: 'The Lullaby Cat',
    company: 'Personal project',
    description:
      'Built a full Canvas browser game in one week, including concept ideation, low-fidelity mockups, execution planning, and implementation of rendering logic, mechanics, and UI styling. Deployed the project using GitHub for hosting.',
    image: '/lullaby-cat.jpg',
    tech: ['Javascript', 'HTML5', 'CSS', 'canvas'],
    type: 'Personal Project',
    url: 'https://matildedacosta.github.io/The-Lullaby-Cat-Game/',
  }, */
];
