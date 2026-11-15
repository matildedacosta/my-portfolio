export function HomeHeader() {
  return (
    <header className="flex flex-col items-center gap-0.5 pt-3 text-center md:pt-4 lg:pt-5">
      <span className="text-lg font-[family-name:var(--font-home-logo)] md:text-xl lg:text-2xl">
        digitalcasa
      </span>
      <span className="font-sans text-xs italic">Freelance Web Developer</span>
    </header>
  );
}
