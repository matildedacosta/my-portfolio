import SectionButtons from '@/components/section-buttons/SectionButtons';

export default function Home() {
  return (
    <>
      <header className="w-full px-xl py-sm flex text-center flex-col items-center justify-center text-dusty-rose">
        <h1 className="text-2xl md:text-4xl xl:text-6xl font-bold leading-(--line-height-tight)">
          Matilde da Costa
        </h1>
        <h4 className="text-sm">
          I turn your designs into responsive web apps and create your SEO website
        </h4>
      </header>

      <main className="px-md py-sm xl:p-2xl w-full flex items-center justify-center gap-lg">
        <section id="center-section">
          <div
            id="main-circle"
            className="rounded-full h-[90px] w-[90px] text-2xl md:h-[120px] md:w-[120px] md:text-4xl xl:h-[180px] xl:w-[180px] xl:text-6xl border border-dusty-rose bg-deep-navy text-dusty-rose flex items-center justify-center font-bold"
          />
        </section>
        <SectionButtons />
      </main>

      <footer className="flex items-center justify-center p-sm">github and linkedin icons</footer>
    </>
  );
}
