'use client';

import { ChevronLeft, ChevronRight, Globe, Layers, ScanSearch, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NavPill } from '@/components/home-draft/NavPill';

// Same services/icons/copy as the live site's Services section — just
// reordered per the requested tab order. Curating the wording comes later.
const SERVICES = [
  {
    icon: Globe,
    title: 'Landing Pages & Marketing Sites',
    description: [
      'A well-built landing page can make or break a first impression. I build fast, polished sites in React, Next.js or Framer that are easy to maintain and built to convert.',
      "If you have brand guidelines or design references, I can handle the design too — though I'll always be upfront about what falls within my remit as a developer, not a designer.",
    ],
    pricingModel: 'Fixed price — defined through a scoping conversation.',
  },
  {
    icon: Layers,
    title: 'Frontend Project Lead',
    description: [
      "Need someone to take ownership of a frontend project from start to finish? I'll handle the architecture, lead the build in React or Next.js, and make sure what gets shipped is solid, scalable and well-documented.",
      'This goes beyond writing code — I bridge the gap between product decisions and technical execution so nothing gets lost in translation.',
    ],
    pricingModel: 'Hourly or fixed price — defined through a scoping conversation.',
  },
  {
    icon: Users,
    title: 'Embedded Frontend Developer',
    description: [
      'For teams that need a reliable frontend hand — someone who understands the product, communicates with everyone from designers to backend developers, and gets things done without needing to be micromanaged.',
      "I work closely with your team on a flexible basis, bringing the same care and product mindset I'd bring if I were in-house. From debugging and refactoring to building out new features, I'm in it with you.",
    ],
    pricingModel: 'Hourly — engagement length and availability discussed upfront.',
  },
  {
    icon: ScanSearch,
    title: 'Frontend Audit & Action Plan',
    description: [
      "Not sure why your frontend feels slow, fragile, or hard to maintain? I'll go through your codebase, identify what's holding it back, and deliver a clear, prioritised action plan so you know exactly what needs fixing and why.",
      "You get a documented report you can act on — whether that's with me or your own team.",
    ],
    pricingModel: 'Hourly — scope and estimated time discussed upfront.',
  },
];

export function ServicesContent() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SERVICES[activeIndex];

  const trackRef = useRef<HTMLDivElement>(null);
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
  }, []);

  const scrollTabs = (direction: 1 | -1) => {
    trackRef.current?.scrollBy({ left: direction * 200, behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="mb-1 text-base font-semibold text-black">
          Let&apos;s choose the blueprint
        </h3>
        <p className="text-sm font-light text-black/70">
          I&apos;m enthusiastic about the possibility of us working together and committed to
          doing the best work I can for you. If you can&apos;t find anything here resembling
          what you need, please don&apos;t feel discouraged. Reach out and let&apos;s see if
          there&apos;s something we can do about it!
        </p>
      </div>

      <div className="h-px bg-primary/10" aria-hidden="true" />

      {/* Service tabs — a single-line carousel; the arrows only show up when
          there's more to scroll to on that side */}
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
          className="flex flex-nowrap gap-1.5 overflow-x-auto scroll-smooth p-1 pb-2 md:gap-2 lg:gap-3"
        >
          {SERVICES.map(({ icon: Icon, title }, index) => (
            <NavPill
              key={title}
              label={title}
              icon={<Icon size={14} className="shrink-0" />}
              variant={index === activeIndex ? 'inverted' : 'default'}
              size="sm"
              onClick={() => setActiveIndex(index)}
              className="shrink-0"
            />
          ))}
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

      {/* Copy for the active service */}
      <div className="flex flex-col gap-3">
        {active.description.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-relaxed text-black">
            {paragraph}
          </p>
        ))}
        <p className="text-xs font-light italic text-black/60">{active.pricingModel}</p>
      </div>
    </div>
  );
}
