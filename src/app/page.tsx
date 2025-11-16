export default function Home() {
  return (
    <>
      <header className="w-full h-[10%] flex items-center justify-center text-dusty-rose p-md">
        <h1 className="text-2xl md:text-4xl xl:text-6xl text-center font-bold leading-(--line-height-tight)">
          Matilde da Costa
        </h1>
      </header>

      <main className="sm:p-lg p-w-full h-[80%] flex justify-center items-center">
        <section id="center-section">
          <div
            id="main-circle"
            className="rounded-full h-[90px] w-[90px] text-2xl md:h-[120px] md:w-[120px] md:text-4xl xl:h-[180px] xl:w-[180px] xl:text-6xl border border-dusty-rose bg-deep-navy text-dusty-rose flex items-center justify-center font-bold"
          >
            <span>MdC</span>
          </div>
        </section>
      </main>

      <footer className="h-[10%]"></footer>
    </>
  );
}
