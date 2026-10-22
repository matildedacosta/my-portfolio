/* Decorative SVGs along the bottom of the main area, matching the reference
   layout. Card-edge pieces (house, lamp, medal, plant, laundry) live in HeroCard. */
const ITEMS: { src: string; className: string }[] = [
  { src: 'cat-bed-svg.svg', className: 'left-[3%] bottom-[3%] w-24 -rotate-[2deg]' },
  { src: 'cat-svg.svg', className: 'left-[13%] bottom-[1%] w-20 rotate-[3deg]' },
  { src: 'music-player-svg.svg', className: 'left-[31%] bottom-[3%] w-24 -rotate-[4deg]' },
  { src: 'plant-3-svg.svg', className: 'left-[42%] bottom-[2%] w-24 rotate-[2deg]' },
  { src: 'sofa-svg.svg', className: 'right-[16%] bottom-[3%] w-32' },
  { src: 'dog-svg.svg', className: 'right-[4%] bottom-[2%] w-20 rotate-[6deg]' },
];

export function DraftScatter() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-8 bottom-0 z-0 overflow-hidden select-none"
    >
      {ITEMS.map((item, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={`/home-draft-svgs/${item.src}`}
          alt=""
          className={`absolute ${item.className}`}
        />
      ))}
    </div>
  );
}
