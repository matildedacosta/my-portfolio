'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { isPlainClick } from '@/components/home/navigation';

// With an href, the item is a link (its room's URL) instead of a button.
export type WallItem = { src: string; label: string; href?: string };

// Both swing from a nail; the frames' nail sits higher up their SVG.
const EFFECT_CLASS = { plaque: 'plaque-swing', frame: 'frame-sway' } as const;

// How long the tap animation plays on touch screens before navigating.
const TAP_DELAY_MS = 600;

type WallPickerProps = {
  items: WallItem[];
  onSelect: (index: number) => void;
  // Which item the mobile carousel opens on (e.g. the one just visited).
  initialIndex?: number;
  effect: keyof typeof EFFECT_CLASS;
  // On touch screens, play the effect once before navigating.
  playOnTap?: boolean;
  mobileItemClassName: string;
  // Leave out when something else takes the wall's place from md up.
  desktopItemClassName?: string;
};

// The "wall" a room starts from (plaques in Services, frames in Projects):
// a row of SVG buttons on md+, and a swipeable carousel on mobile with dots
// on top showing how many there are and arrows either side.
export function WallPicker({
  items,
  onSelect,
  initialIndex = 0,
  effect,
  playOnTap,
  mobileItemClassName,
  desktopItemClassName,
}: WallPickerProps) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [carouselIndex, setCarouselIndex] = useState(initialIndex);
  const [pressedIndex, setPressedIndex] = useState<number | null>(null);
  const tapTimeout = useRef<ReturnType<typeof setTimeout>>(undefined);

  // The carousel mounts scrolled to the start — jump to the initial item.
  useEffect(() => {
    const el = carouselRef.current;
    if (el) el.scrollLeft = initialIndex * el.clientWidth;
    return () => clearTimeout(tapTimeout.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    setCarouselIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  const scrollToItem = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
  };

  const select = (index: number) => {
    const isTouch = window.matchMedia('(hover: none)').matches;
    if (!playOnTap || !isTouch) {
      onSelect(index);
      return;
    }
    if (pressedIndex !== null) return;
    setPressedIndex(index);
    tapTimeout.current = setTimeout(() => onSelect(index), TAP_DELAY_MS);
  };

  const renderItem = ({ src, label, href }: WallItem, index: number, className: string) => {
    const props = {
      'aria-label': label,
      className: `group block w-full ${className} ${index === pressedIndex ? 'wall-pressed' : ''}`,
      children: (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/home-svgs/${src}`} alt="" className={`${EFFECT_CLASS[effect]} h-auto w-full`} />
      ),
    };

    if (href) {
      return (
        <a
          key={label}
          href={href}
          onClick={(e) => {
            // Cmd/ctrl-click etc. opens the room in a new tab as usual.
            if (!isPlainClick(e)) return;
            e.preventDefault();
            select(index);
          }}
          {...props}
        />
      );
    }

    return <button key={label} type="button" onClick={() => select(index)} {...props} />;
  };

  return (
    <>
      <div className="flex flex-col items-center gap-3 py-2 md:hidden">
        <div className="flex items-center gap-1.5">
          {items.map(({ label }, index) => (
            <button
              key={label}
              type="button"
              onClick={() => scrollToItem(index)}
              aria-label={`Show ${label}`}
              aria-current={index === carouselIndex}
              className={`h-2 rounded-full transition-all ${
                index === carouselIndex ? 'w-5 bg-[#855866]' : 'w-2 bg-[#E1D2D6]'
              }`}
            />
          ))}
        </div>

        <div className="flex w-full items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToItem(carouselIndex - 1)}
            disabled={carouselIndex === 0}
            aria-label="Previous"
            className="shrink-0 text-[#855866] transition-opacity disabled:opacity-30"
          >
            <ChevronLeft size={24} />
          </button>

          <div
            ref={carouselRef}
            onScroll={onCarouselScroll}
            className="scrollbar-hide flex flex-1 snap-x snap-mandatory overflow-x-auto"
          >
            {items.map((item, index) => (
              <div key={item.label} className="flex w-full shrink-0 snap-center justify-center py-2">
                {renderItem(item, index, mobileItemClassName)}
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToItem(carouselIndex + 1)}
            disabled={carouselIndex === items.length - 1}
            aria-label="Next"
            className="shrink-0 text-[#855866] transition-opacity disabled:opacity-30"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>

      {desktopItemClassName && (
        <div
          className="hidden gap-6 py-2 md:grid"
          style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
        >
          {items.map((item, index) => renderItem(item, index, `mx-auto ${desktopItemClassName}`))}
        </div>
      )}
    </>
  );
}
