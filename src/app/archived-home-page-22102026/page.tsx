import type { Metadata } from 'next';
import { About } from '@/components/about/About';
import { Contact } from '@/components/contact/Contact';
import { Footer } from '@/components/footer/Footer';
import Header from '@/components/header/Header';
import { Hero } from '@/components/hero/Hero';
import { Projects } from '@/components/projects/Projects';
import { References } from '@/components/references/References';
import { Services } from '@/components/services/Services';
import { Skills } from '@/components/skills/Skills';

// The previous home page, archived on 22/10/2026 when the Digital Casa
// design replaced it at "/". Reachable by URL, not indexed.
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function ArchivedHomePage() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
        <Services />
        <Skills />
        <Projects />
        <References />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
