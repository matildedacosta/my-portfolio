const SectionButtons = () => {
  const circles = [
    { title: 'stack' },
    { title: 'projects' },
    { title: 'experience' },
    { title: 'references' },
    { title: 'services' },
    { title: 'contact' },
  ];

  return (
    <section id="side-circles" className="flex flex-col gap-md">
      {circles.map((section) => {
        return (
          <div
            id={`projects-circle-${section.title}`}
            className="rounded-full h-[60px] w-[60px] text-2xl md:h-[120px] md:w-[120px] md:text-4xl xl:h-[180px] xl:w-[180px] xl:text-6xl bg-dusty-rose-light text-soft-gray flex items-center justify-center font-bold"
          ></div>
        );
      })}
    </section>
  );
};

export default SectionButtons;
