import { About } from '@/components/about/About';
import { Footer } from '@/components/footer/Footer';
import Header from '@/components/header/Header';
import { Hero } from '@/components/hero/Hero';

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <About />
      </main>

      <Footer />
    </>
  );
}
