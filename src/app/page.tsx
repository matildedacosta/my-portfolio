import { About } from '@/components/about/About';
import { Contact } from '@/components/contact/Contact';
import { Footer } from '@/components/footer/Footer';
import Header from '@/components/header/Header';
import { Hero } from '@/components/hero/Hero';
import { Projects } from '@/components/projects/Projects';
import { References } from '@/components/references/References';
import { Services } from '@/components/services/Services';
import { Skills } from '@/components/skills/Skills';

export default function Home() {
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
