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
    <div className="flex flex-col gap-2">
      <div>
        <h3 className="mb-1 text-base font-semibold text-black">
          Let&apos;s choose the blueprint
        </h3>
        <p className="text-sm font-light text-black/70 md:hidden">
          I&apos;m enthusiastic about the possibility of us working together! If you can&apos;t
          find anything here resembling what you need, please reach out.
        </p>
        <p className="hidden text-sm font-light text-black/70 md:block">
          I&apos;m enthusiastic about the possibility of us working together and committed to
          doing the best work I can for you. If you can&apos;t find anything here resembling
          what you need, please don&apos;t feel discouraged. Reach out and let&apos;s see if
          there&apos;s something we can do about it!
        </p>
      </div>

      <div className="h-px bg-primary/10" aria-hidden="true" />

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
      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-3 lg:min-h-[12rem]">
          {active.description.map((paragraph, index) => (
            <Fragment key={index}>
              <p className="text-xs leading-relaxed text-black md:text-sm">{paragraph}</p>
              {active.pills && index === 0 && (
                <div className="flex flex-wrap gap-1.5 md:gap-2">
                  {active.pills.map((pill) => (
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
          <span>{active.pricingModel}</span>
        </div>
      </div>
    </div>
  );
}
