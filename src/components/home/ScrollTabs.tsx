'use client';

import { ChevronLeft, ChevronRight, type LucideIcon } from 'lucide-react';
import { Fragment, useEffect, useRef, useState } from 'react';
import { isPlainClick } from '@/components/home/navigation';

// With an href, the tab is a link (e.g. a project's URL) instead of a button.
export type TabItem = { label: string; icon?: LucideIcon; href?: string };

type ScrollTabsProps = {
  tabs: TabItem[];
  activeIndex: number;
  onChange: (index: number) => void;
};

// A single continuous strip of tabs (like the footer bar), segments divided
// by a faint primary divider; the active segment gets the primary fill +
// shadow. Scrolls sideways when the tabs don't fit — the arrows only show
// up when there's more to scroll to.
export function ScrollTabs({ tabs, activeIndex, onChange }: ScrollTabsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLElement | null)[]>([]);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollArrows = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 1);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    updateScrollArrows();
    const el = trackRef.current;
    if (!el) return;

    el.addEventListener('scroll', updateScrollArrows, { passive: true });
    window.addEventListener('resize', updateScrollArrows);
    return () => {
      el.removeEventListener('scroll', updateScrollArrows);
      window.removeEventListener('resize', updateScrollArrows);
    };
  }, [tabs.length]);

  // Keep the active tab in view when it's partly scrolled off.
  useEffect(() => {
    tabRefs.current[activeIndex]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'nearest',
    });
  }, [activeIndex]);

  const scrollTabs = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * 200, behavior: 'smooth' });
  };

  return (
    <div className="flex items-center gap-1">
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scrollTabs(-1)}
          aria-label="Scroll tabs left"
          className="shrink-0 text-primary transition-opacity hover:opacity-70"
        >
          <ChevronLeft size={18} />
        </button>
      )}

      <div
        ref={trackRef}
        className="scrollbar-hide flex flex-nowrap items-stretch overflow-x-auto scroll-smooth rounded-[8px] bg-[#F4EFF1] md:rounded-[10px] lg:rounded-[12px]"
      >
        {tabs.map(({ label, icon: Icon, href }, index) => {
          const isActive = index === activeIndex;
          const props = {
            ref: (el: HTMLElement | null) => {
              tabRefs.current[index] = el;
            },
            className: `flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-1.5 text-xs font-medium transition-colors md:gap-1.5 md:px-2.5 md:py-1.5 md:text-sm lg:px-3 lg:py-2 ${
              isActive
                ? 'bg-[#855866] text-[#FDFDFD] shadow-[1.5px_1px_0_0_#E1D2D6] md:shadow-[2px_1px_0_0_#E1D2D6] lg:shadow-[3px_1.5px_0_0_#E1D2D6]'
                : 'text-black/70 hover:opacity-70'
            }`,
            children: (
              <>
                {Icon && <Icon size={13} className="shrink-0" />}
                <span>{label}</span>
              </>
            ),
          };

          return (
            <Fragment key={label}>
              {index > 0 && (
                <div className="w-px shrink-0 self-stretch bg-primary/10" aria-hidden="true" />
              )}
              {href ? (
                <a
                  href={href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    if (!isPlainClick(e)) return;
                    e.preventDefault();
                    onChange(index);
                  }}
                  {...props}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => onChange(index)}
                  aria-pressed={isActive}
                  {...props}
                />
              )}
            </Fragment>
          );
        })}
      </div>

      {canScrollRight && (
        <button
          type="button"
          onClick={() => scrollTabs(1)}
          aria-label="Scroll tabs right"
          className="shrink-0 text-primary transition-opacity hover:opacity-70"
        >
          <ChevronRight size={18} />
        </button>
      )}
    </div>
  );
}
