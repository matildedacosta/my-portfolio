import { HomeFooter } from '@/components/home/HomeFooter';
import { HomeHeader } from '@/components/home/HomeHeader';
import { HeroCard } from '@/components/home/HeroCard';
import { SITE_NAME, SITE_URL } from '@/utils/data/pages';

const SOCIAL_PROFILES = [
  'https://www.linkedin.com/in/matildedacosta/',
  'https://github.com/matildedacosta',
];

// Structured data so search engines know who's behind the site and what's
// offered (https://schema.org): the site, the person, and the business.
const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: 'en',
      publisher: { '@id': `${SITE_URL}/#business` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#matilde`,
      name: 'Matilde da Costa',
      jobTitle: 'Freelance Web Developer',
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/matilde-da-costa.jpg`,
      address: { '@type': 'PostalAddress', addressLocality: 'Lisbon', addressCountry: 'PT' },
      sameAs: SOCIAL_PROFILES,
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#business`,
      name: SITE_NAME,
      url: SITE_URL,
      image: `${SITE_URL}/og-image.jpg`,
      logo: `${SITE_URL}/icon-512.png`,
      description:
        'Freelance web development studio by Matilde da Costa: marketing websites, portfolios, blogs, landing pages and web apps, from start to launch.',
      email: 'matildecosta.freelancing@gmail.com',
      address: { '@type': 'PostalAddress', addressLocality: 'Lisbon', addressCountry: 'PT' },
      areaServed: 'Worldwide',
      founder: { '@id': `${SITE_URL}/#matilde` },
      sameAs: SOCIAL_PROFILES,
      makesOffer: [
        { name: 'Landing Pages & Marketing Sites', path: '/services/landing-pages' },
        { name: 'Frontend Development', path: '/services/frontend' },
        { name: 'Frontend Audit & Action Plan', path: '/services/audits' },
      ].map(({ name, path }) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name, url: `${SITE_URL}${path}` },
      })),
    },
  ],
};

// The one home page every URL renders; which room is open comes from the URL
// (see HeroCard).
export function HomePage() {
  return (
    <main
      className="relative isolate flex min-h-screen flex-col text-[#5A3A44]"
      style={{
        background:
          'radial-gradient(circle, #F4EFF1 2px, transparent 0.7px) 0 0/18px 18px, ' +
          'linear-gradient(180deg, #F4EFF1 0%, #FDFDFD 22%, #FDFDFD 70%, #F4EFF1 100%)',
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <HomeHeader />

      <section className="relative flex flex-1 items-center justify-center px-4 py-6 md:py-8 lg:py-10">
        <HeroCard />
      </section>

      <HomeFooter />
    </main>
  );
}
