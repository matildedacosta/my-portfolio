'use client';

import {
  Archive,
  ArrowRightLeft,
  Blocks,
  Bug,
  ChevronLeft,
  ChevronRight,
  FileText,
  FlaskConical,
  Gauge,
  Globe,
  Layers,
  PenTool,
  RefreshCw,
  Rocket,
  ScanSearch,
  Server,
  ShieldAlert,
  Sparkles,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';
import { Fragment, useEffect, useRef, useState } from 'react';

// Same services/icons/copy as the live site's Services section — just
// reordered per the requested tab order. Curating the wording comes later.
const SERVICES = [
  {
    icon: Globe,
    title: 'Landing Pages & Marketing Sites',
    headline: 'A website with a purpose',
    description: [
      <Fragment key="intro">
        <span className="font-semibold">
          The intention behind your project drives every decision
        </span>{' '}
        in designing, building, and orchestrating its launch. If we&apos;re building a
        portfolio, your craft&apos;s identity needs to shine through the page&apos;s skeleton
        and live in the small details that invite the viewer to navigate. If it&apos;s a
        marketing website, SEO and the placement of calls to action are fundamental to remind
        the guest of the value of the product and guide them to convert.
      </Fragment>,

      <span key="role" className="font-semibold">
        My role here is to understand that intention and execute the right solution, using the
        tools that fit the job.
      </span>,
    ],
    pills: [
      { label: 'Create from scratch', icon: Sparkles },
      { label: 'Build from design', icon: PenTool },
      { label: 'Website migration', icon: ArrowRightLeft },
      { label: 'Website optimisation', icon: Gauge },
      { label: 'Hosting', icon: Server },
    ],
    pricingModel: 'Fixed price · defined through a scoping conversation.',
  },
  {
    icon: Layers,
    title: 'Frontend Project Lead',
    headline: 'A frontend foundation built to last',
    description: [
      <Fragment key="intro">
        Need someone to{' '}
        <span className="font-semibold">build the foundation of your frontend project</span>?
        When the core is well thought out, executed with intention, and built systematically,
        it pays off down the line: you save money, gain a sense of security, and feel more
        confident adding new features, catching and fixing bugs, and understanding what your
        app is actually doing.
      </Fragment>,
      <span key="closing" className="font-semibold">
        I love starting projects from the ground up, and just as importantly, I thrive on
        documenting them well, so you have a clear, easy understanding of what was actually
        done and how your app works.
      </span>,
    ],
    pills: [
      { label: 'From scratch', icon: Sparkles },
      { label: 'Error Handling', icon: ShieldAlert },
      { label: 'Design Patterns', icon: Blocks },
      { label: 'Testing System', icon: FlaskConical },
      { label: 'Documentation', icon: FileText },
    ],
    pricingModel: 'Hourly or fixed price · defined through a scoping conversation.',
  },
  {
    icon: Users,
    title: 'Embedded Frontend Developer',
    headline: 'An extra pair of hands for your team',
    description: [
      <Fragment key="intro">
        If you need an{' '}
        <span className="font-semibold">
          extra pair of hands for a project or a specific time frame
        </span>
        , I&apos;d love to help. I&apos;ve worked across all types of workflow environments,
        from Agile to Waterfall, with everything from small startups to scale-up companies,
        handling tight deadlines and fast-paced teams, from hotfixes to complex refactors.
      </Fragment>,
      <span key="closing" className="font-semibold">
        I can help your team breathe a little easier, serving as a driving force for the
        project.
      </span>,
    ],
    pills: [
      { label: 'Refactoring', icon: RefreshCw },
      { label: 'Feature Implementation', icon: Rocket },
      { label: 'Fast Delivery', icon: Zap },
      { label: 'Bug Detection', icon: Bug },
    ],
    pricingModel: 'Hourly · engagement length and availability discussed upfront.',
  },
  {
    icon: ScanSearch,
    title: 'Frontend Audit & Action Plan',
    headline: 'A clear picture of your frontend, and a plan to fix it',
    description: [
      <Fragment key="intro">
        Sometimes we move fast in the beginning, and before we know it, the project has grown
        large, legacy code has piled up, and bugs are popping up out of nowhere. This is where
        a <span className="font-semibold">Frontend Audit becomes fundamental</span>. It helps
        us get a clearer picture of what&apos;s actually happening, where the mold is or
        what&apos;s creating humidity, and{' '}
        <span className="font-semibold">
          takes the overwhelm away by defining a list of priorities, going corner by corner to
          clean the house
        </span>
        .
      </Fragment>,
      <span key="closing" className="font-semibold">
        My role here is to perform a thorough diagnosis of your project and deliver a full
        report covering what&apos;s causing development delays, possible security threats, and
        vulnerabilities that could lead to bugs, along with an action plan backed by risk
        analysis.
      </span>,
    ],
    pills: [
      { label: 'Risk Identification', icon: ShieldAlert },
      { label: 'Bug Detection', icon: Bug },
      { label: 'Refactor Opportunities', icon: RefreshCw },
      { label: 'Performance Bottlenecks', icon: Gauge },
      { label: 'Legacy Code Diagnosis', icon: Archive },
    ],
    pricingModel: 'Hourly · scope and estimated time discussed upfront.',
  },
];

type Service = (typeof SERVICES)[number];

// The Frontend room merges Project Lead and Embedded Developer into one
// story. Kept out of SERVICES so the (hidden) tabs still show the originals.
const FRONTEND_SERVICE: Service = {
  icon: Layers,
  title: 'Frontend Development',
  headline: 'A frontend built to last',
  description: [
    <Fragment key="intro">
      Whether you need someone to{' '}
      <span className="font-semibold">lay the foundation of a new project</span> or an{' '}
      <span className="font-semibold">extra pair of hands on one that&apos;s already underway</span>
      , I&apos;d love to help. When the core is thought out and built with intention, it pays off
      down the line: you save money, add features with confidence, and catch bugs before they
      catch you.
    </Fragment>,
    <span key="closing" className="font-semibold">
      I&apos;ve worked with small startups and scale-ups, in Agile and Waterfall teams, on
      everything from hotfixes to complex refactors, and I document as I go, so you always know
      what was done and how your app works.
    </span>,
  ],
  pills: [
    { label: 'From scratch', icon: Sparkles },
    { label: 'Feature Implementation', icon: Rocket },
    { label: 'Refactoring', icon: RefreshCw },
    { label: 'Design Patterns', icon: Blocks },
    { label: 'Error Handling', icon: ShieldAlert },
    { label: 'Testing System', icon: FlaskConical },
    { label: 'Documentation', icon: FileText },
  ],
  pricingModel: 'Hourly or fixed price · depending on the scope and time frame.',
};

// Plaque buttons shown below the divider, each opening its service's room.
const PLAQUES = [
  {
    src: 'landing-pages-plaque-svg.svg',
    label: 'Landing Pages & Marketing Sites',
    service: SERVICES[0],
  },
  { src: 'frontend-plaque-svg.svg', label: 'Frontend', service: FRONTEND_SERVICE },
  { src: 'audits-plaque-svg.svg', label: 'Audits', service: SERVICES[3] },
];

// The tab strip + tab content is hidden for now in favour of the plaques,
// but kept around since it'll be reused later.
const SHOW_TABS = false;

function ServiceCopy({ service, minHeight }: { service: Service; minHeight?: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      <div className={`flex flex-col gap-3 ${minHeight ? 'lg:min-h-[12rem]' : ''}`}>
        {service.description.map((paragraph, index) => (
          <Fragment key={index}>
            <p className="text-xs leading-relaxed text-black md:text-sm">{paragraph}</p>
            {service.pills && index === 0 && (
              <div className="flex flex-wrap gap-1.5 md:gap-2">
                {service.pills.map((pill) => (
                  <div
                    key={pill.label}
                    className="flex items-center gap-1.5 rounded-[6px] border border-primary/15 bg-primary/10 px-2 py-1 text-xs text-black md:gap-2 md:rounded-[8px] md:px-3 md:py-1.5 md:text-sm lg:gap-1.5 lg:rounded-[10px] lg:px-2 lg:py-1 lg:text-xs"
                  >
                    <pill.icon className="h-3 w-3 shrink-0 text-primary md:h-3.5 md:w-3.5 lg:h-3 lg:w-3" />
                    <span>{pill.label}</span>
                  </div>
                ))}
              </div>
            )}
          </Fragment>
        ))}
      </div>

      <div className="flex w-full items-center justify-center gap-1.5 bg-[#F4EFF175] py-2 text-xs font-light text-[#5a3a44]">
        <Wallet size={14} className="shrink-0" />
        <span>{service.pricingModel}</span>
      </div>
    </div>
  );
}

// Layout for a service inside a plaque's room: headline on top, copy on the
// left and the pills wrapping on the right (stacked on mobile), pricing below.
function ServiceRoom({ service }: { service: Service }) {
  return (
    <div className="flex flex-col gap-3">
      <div>
        <h4 className="flex items-center gap-2 text-lg font-semibold text-black lg:text-xl">
          <service.icon className="h-4 w-4 shrink-0 text-[#855866] lg:h-5 lg:w-5" />
          <span>{service.headline}</span>
        </h4>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-start md:gap-6">
        {/* On mobile the text wrapper is display:contents so the pills can
            slot in (via order) between the first paragraph and the closing
            line; from md up it's a normal left column next to the pills. */}
        <div className="contents md:flex md:flex-1 md:flex-col md:gap-3">
          {service.description.map((paragraph, index) => (
            <p
              key={index}
              className={`text-sm leading-relaxed text-black md:order-none ${
                index === 0 ? 'order-1' : 'order-3'
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="order-2 flex flex-wrap content-start gap-2 md:order-none md:w-[38%] md:shrink-0">
          {service.pills.map((pill) => (
            <div
              key={pill.label}
              className="flex items-center gap-2 rounded-[8px] border border-primary/15 bg-primary/10 px-3 py-1 text-sm text-black md:rounded-[10px] md:py-2"
            >
              <pill.icon className="h-4 w-4 shrink-0 text-primary" />
              <span>{pill.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex w-full items-center gap-2 bg-[#F4EFF175] px-3 py-2 text-sm font-light text-[#5a3a44]">
        <Wallet size={16} className="shrink-0" />
        <span>{service.pricingModel}</span>
      </div>
    </div>
  );
}

export function ServicesContent() {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = SERVICES[activeIndex];

  const [selectedPlaque, setSelectedPlaque] = useState<number | null>(null);
  const plaque = selectedPlaque === null ? null : PLAQUES[selectedPlaque];

  const carouselRef = useRef<HTMLDivElement>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  const onCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el) return;
    setCarouselIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  // Coming back from a room remounts the carousel at the start — jump it
  // back to the plaque that was showing so it matches the dots.
  useEffect(() => {
    const el = carouselRef.current;
    if (selectedPlaque !== null || !el) return;
    el.scrollLeft = carouselIndex * el.clientWidth;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPlaque]);

  const scrollToPlaque = (index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: 'smooth' });
  };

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
    <div className="flex flex-col gap-2">
      {/* Intro + divider only on the front desk (the plaques view) — each
          service page goes straight to its own copy. */}
      {!plaque && (
        <>
          <div>
            <h3 className="mb-1 text-base font-semibold text-black lg:text-lg">
              Welcome to my office!
            </h3>
            <p className="text-sm font-light text-black/70 md:hidden">
              I&apos;d love for us to work together!{' '}
              <span className="font-semibold">Knock on each door</span> to find the right fit.
              Can&apos;t find what you need?
              <span className="block font-semibold">
                Reach out and let&apos;s see what we can do!
              </span>
            </p>
            <p className="hidden text-sm font-light text-black/70 md:block lg:text-base">
              I&apos;m enthusiastic about the possibility of us working together.{' '}
              <span className="font-semibold">Knock on each door</span> to get a feel for which
              kind of project best fits what you have in mind. If you can&apos;t find anything
              here resembling what you need, please don&apos;t feel discouraged.
              <span className="block font-semibold">
                Reach out and let&apos;s see if there&apos;s something we can do about it!
              </span>
            </p>
          </div>

          <div className="h-px bg-primary/10" aria-hidden="true" />
        </>
      )}

      {/* Plaques — pick one to see its copy, the button returns to the plaques. */}
      {plaque ? (
        <div className="flex flex-col gap-3">
          {/* Breadcrumb on the left, back link on the far right. */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1 text-sm font-medium"
            >
              <button
                type="button"
                onClick={() => setSelectedPlaque(null)}
                className="text-black/50 transition-colors hover:text-black/70"
              >
                Office
              </button>
              <ChevronRight size={14} className="shrink-0 text-black/50" aria-hidden="true" />
              <span className="text-[#855866]" aria-current="page">
                {plaque.label}
              </span>
            </nav>
            <button
              type="button"
              onClick={() => setSelectedPlaque(null)}
              className="ml-auto hidden items-center gap-1 text-sm font-medium text-[#855866] transition-opacity hover:opacity-70 md:flex"
            >
              <ChevronLeft size={16} className="shrink-0" />
              <span>Back to the front desk</span>
            </button>
          </div>
          <ServiceRoom service={plaque.service} />
        </div>
      ) : (
        <>
          {/* Mobile: one plaque at a time — swipeable (scroll-snap), with dots
              on top showing there are three and arrows either side. */}
          <div className="flex flex-col items-center gap-3 py-2 md:hidden">
            <div className="flex items-center gap-1.5">
              {PLAQUES.map(({ label }, index) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => scrollToPlaque(index)}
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
                onClick={() => scrollToPlaque(carouselIndex - 1)}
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
                {PLAQUES.map(({ src, label }, index) => (
                  <div key={label} className="flex w-full shrink-0 snap-center justify-center py-2">
                    <button
                      type="button"
                      onClick={() => setSelectedPlaque(index)}
                      aria-label={label}
                      className="group w-full max-w-[9rem]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`/home-draft-svgs/${src}`}
                        alt=""
                        className="plaque-swing h-auto w-full"
                      />
                    </button>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => scrollToPlaque(carouselIndex + 1)}
                disabled={carouselIndex === PLAQUES.length - 1}
                aria-label="Next"
                className="shrink-0 text-[#855866] transition-opacity disabled:opacity-30"
              >
                <ChevronRight size={24} />
              </button>
            </div>
          </div>

          <div className="hidden grid-cols-3 gap-6 py-2 md:grid">
            {PLAQUES.map(({ src, label }, index) => (
              <button
                key={label}
                type="button"
                onClick={() => setSelectedPlaque(index)}
                aria-label={label}
                className="group mx-auto w-full max-w-[10rem]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/home-draft-svgs/${src}`}
                  alt=""
                  className="plaque-swing h-auto w-full"
                />
              </button>
            ))}
          </div>
        </>
      )}

      {SHOW_TABS && (
        <>
          {/* Service tabs — a single continuous strip (like the footer bar),
              segments divided by a faint primary divider; the active segment
              gets the primary fill + shadow. Still a carousel on narrow
              screens; the arrows only show up when there's more to scroll to. */}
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
              className="flex flex-nowrap items-stretch overflow-x-auto scroll-smooth rounded-[8px] bg-[#F4EFF1] md:rounded-[10px] lg:rounded-[12px]"
            >
              {SERVICES.map(({ icon: Icon, title }, index) => (
                <Fragment key={title}>
                  {index > 0 && (
                    <div className="w-px shrink-0 self-stretch bg-primary/10" aria-hidden="true" />
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    className={`flex shrink-0 items-center gap-1 whitespace-nowrap px-2 py-1.5 text-xs font-medium transition-colors md:gap-1.5 md:px-2.5 md:py-1.5 md:text-sm lg:px-3 lg:py-2 ${
                      index === activeIndex
                        ? 'bg-[#855866] text-[#FDFDFD] shadow-[1.5px_1px_0_0_#E1D2D6] md:shadow-[2px_1px_0_0_#E1D2D6] lg:shadow-[3px_1.5px_0_0_#E1D2D6]'
                        : 'text-black/70 hover:opacity-70'
                    }`}
                  >
                    <Icon size={13} className="shrink-0" />
                    <span>{title}</span>
                  </button>
                </Fragment>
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

          {/* Copy for the active service — the pills (if this tab has any) sit
              in a wrapped row right after the first paragraph, before the rest.
              The min-height on lg+ keeps this region (and so the modal, which
              sizes itself to its content) a constant size across tabs, sized to
              fit the longest tab's copy without needing to scroll. */}
          <ServiceCopy service={active} minHeight />
        </>
      )}
    </div>
  );
}
