'use client';

import { useEffect, useRef, useState } from 'react';
import { isPlainClick } from '@/components/home/navigation';

export type Drawer = { front: string; label: string; href: string };

// Safety net in case the browser never reports the end of the slide (which
// takes 450ms, see .drawer-front in globals.css).
const OPEN_FALLBACK_MS = 500;

type DrawerCabinetProps = {
  drawers: Drawer[];
  onSelect: (index: number) => void;
};

// The cabinet in the Services room: three drawers, side by side (stacked on
// mobile), each a link. Clicking one slides it open, then goes to its page.
// Each drawer is two images stacked in the same box: the shared inside, and
// its own front.
export function DrawerCabinet({ drawers, onSelect }: DrawerCabinetProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const fallback = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(fallback.current), []);

  const finish = (index: number) => {
    clearTimeout(fallback.current);
    onSelect(index);
  };

  const open = (index: number) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      finish(index);
      return;
    }
    if (index === openIndex) return;
    clearTimeout(fallback.current);
    setOpenIndex(index);
    fallback.current = setTimeout(() => finish(index), OPEN_FALLBACK_MS);
  };

  return (
    <div className="cabinet">
      <div className="cabinet-top" />
      <div className="cabinet-body">
        {drawers.map(({ front, label, href }, index) => (
          <a
            key={href}
            href={href}
            aria-label={label}
            className={`drawer ${index === openIndex ? 'is-open' : ''}`}
            onClick={(e) => {
              // Cmd/ctrl-click etc. opens the page in a new tab as usual.
              if (!isPlainClick(e)) return;
              e.preventDefault();
              open(index);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="drawer-inside" src="/home-svgs/services-drawer-inside.svg" alt="" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="drawer-front"
              src={`/home-svgs/${front}`}
              alt=""
              onTransitionEnd={(e) => {
                // Only the slide of the drawer being opened counts, not its
                // shadow fading in or another drawer closing.
                if (e.propertyName === 'transform' && index === openIndex) finish(index);
              }}
            />
          </a>
        ))}
      </div>
      <div className="cabinet-plinth" />
      <div className="cabinet-feet">
        <span />
        <span />
      </div>
    </div>
  );
}
