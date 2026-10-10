import type { Metadata } from 'next';
import { DraftFooter } from '@/components/home-draft/DraftFooter';
import { DraftHeader } from '@/components/home-draft/DraftHeader';
import { HeroCard } from '@/components/home-draft/HeroCard';

export const metadata: Metadata = {
  title: 'Digital Casa • Freelance Frontend Development',
  description: 'Freelance frontend developer specializing in creating modern, responsive web applications.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: { index: false, follow: false },
  },
};

export default function HomeDraftPage() {
  return (
    <main
      className="relative isolate flex min-h-screen flex-col text-[#5A3A44]"
      style={{
        background:
          'radial-gradient(circle, #F4EFF1 2px, transparent 0.7px) 0 0/18px 18px, ' +
          'linear-gradient(180deg, #F4EFF1 0%, #FDFDFD 22%, #FDFDFD 70%, #F4EFF1 100%)',
      }}
    >
      <DraftHeader />

      <section className="relative flex flex-1 items-center justify-center px-4 py-6 md:py-8 lg:py-10">
        <HeroCard />
      </section>

      <DraftFooter />
    </main>
  );
}
