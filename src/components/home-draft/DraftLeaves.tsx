/* Faint leaves drifting across the whole page, swaying as if in a slow breeze.
   The wrapper holds a fixed tilt; the inner img runs the `leaf-sway` keyframe
   (defined in globals.css) with a per-leaf duration/offset so they desync. */
type Leaf = {
  src: string;
  className: string;
  tilt: number;
  opacity: number;
  dur: number;
  delay: number;
};

const LEAVES: Leaf[] = [
  { src: 'big-leaf-svg.svg', className: 'left-[4%] top-[10%] w-28', tilt: -18, opacity: 0.4, dur: 10, delay: -1 },
  { src: 'small-leaf-svg.svg', className: 'left-[16%] top-[38%] w-14', tilt: 24, opacity: 0.32, dur: 8, delay: -4 },
  { src: 'big-leaf-2-svg.svg', className: 'left-[9%] top-[72%] w-24', tilt: 12, opacity: 0.3, dur: 12, delay: -2 },
  { src: 'small-leaf-svg.svg', className: 'left-[33%] top-[7%] w-12', tilt: -30, opacity: 0.38, dur: 9, delay: -6 },
  { src: 'big-leaf-svg.svg', className: 'left-[46%] top-[84%] w-20', tilt: 40, opacity: 0.26, dur: 11, delay: -3 },
  { src: 'small-leaf-svg.svg', className: 'left-[61%] top-[20%] w-14', tilt: -14, opacity: 0.36, dur: 8.5, delay: -1.5 },
  { src: 'big-leaf-2-svg.svg', className: 'right-[6%] top-[14%] w-28', tilt: 20, opacity: 0.38, dur: 10.5, delay: -5 },
  { src: 'small-leaf-svg.svg', className: 'right-[13%] top-[54%] w-12', tilt: -26, opacity: 0.3, dur: 9.5, delay: -2.5 },
  { src: 'big-leaf-svg.svg', className: 'right-[3%] top-[78%] w-24', tilt: 8, opacity: 0.28, dur: 12.5, delay: -7 },
  { src: 'small-leaf-svg.svg', className: 'left-[78%] top-[90%] w-12', tilt: 16, opacity: 0.34, dur: 8, delay: -3.5 },
  { src: 'big-leaf-2-svg.svg', className: 'left-[52%] top-[3%] w-16', tilt: -22, opacity: 0.3, dur: 11, delay: -4.5 },
];

export function DraftLeaves() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
    >
      {LEAVES.map((leaf, i) => (
        <span
          key={i}
          className={`absolute ${leaf.className}`}
          style={{ transform: `rotate(${leaf.tilt}deg)`, opacity: leaf.opacity }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/home-draft-svgs/${leaf.src}`}
            alt=""
            className="leaf-sway block w-full"
            style={{ animationDuration: `${leaf.dur}s`, animationDelay: `${leaf.delay}s` }}
          />
        </span>
      ))}
    </div>
  );
}
