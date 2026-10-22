import { HomeFooter } from '@/components/home/HomeFooter';
import { HomeHeader } from '@/components/home/HomeHeader';
import { HeroCard } from '@/components/home/HeroCard';

// Structured data so search engines know who's behind the site and what's
// offered (https://schema.org/ProfessionalService).
const STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Digital Casa',
  url: 'https://www.digitalcasa.pt',
  image: 'https://www.digitalcasa.pt/og-image.png',
  logo: 'https://www.digitalcasa.pt/icon-512.png',
  description:
    'Freelance web development studio by Matilde da Costa: marketing websites, portfolios, blogs and landing pages, from start to launch.',
  email: 'matildecosta.freelancing@gmail.com',
  address: { '@type': 'PostalAddress', addressLocality: 'Lisbon', addressCountry: 'PT' },
  areaServed: 'Worldwide',
  founder: {
    '@type': 'Person',
    name: 'Matilde da Costa',
    jobTitle: 'Freelance Web Developer',
    sameAs: ['https://www.linkedin.com/in/matildedacosta/', 'https://github.com/matildedacosta'],
  },
  sameAs: ['https://www.linkedin.com/in/matildedacosta/', 'https://github.com/matildedacosta'],
  makesOffer: [
    'Landing Pages & Marketing Sites',
    'Frontend Development',
    'Frontend Audit & Action Plan',
  ].map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
};

export default function HomePage() {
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
