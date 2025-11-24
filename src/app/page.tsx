import Header from '@/components/header/Header';
import { Hero } from '@/components/hero/Hero';

export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
      </main>

      <footer className="flex items-center justify-center p-sm">github and linkedin icons</footer>
    </>
  );
}
