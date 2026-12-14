'use client';

import {
  Archive,
  ArrowRightLeft,
  Blocks,
  Bug,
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
import { Fragment, useState } from 'react';
import { DrawerCabinet } from '@/components/home/DrawerCabinet';
import { RoomHeader } from '@/components/home/RoomHeader';
import { ScrollTabs } from '@/components/home/ScrollTabs';
import { WallPicker } from '@/components/home/WallPicker';
import { goTo, useRoomPath } from '@/components/home/navigation';
import type { ServiceSlug } from '@/utils/data/pages';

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

// Plaque links shown below the divider, each opening its service's room at
// /services/<slug> (titles and descriptions for search live in pages.ts).
const makePlaque = (slug: ServiceSlug, src: string, label: string, service: Service) => ({
  slug,
  src,
  label,
  service,
  href: `/services/${slug}`,
});

// Below md, the services are plaques in a swipeable carousel.
const PLAQUES = [
  makePlaque('landing-pages', 'landing-pages-plaque-svg.svg', 'Landing Pages & Marketing Sites', SERVICES[0]),
  makePlaque('frontend', 'frontend-plaque-svg.svg', 'Frontend', FRONTEND_SERVICE),
  makePlaque('audits', 'audits-plaque-svg.svg', 'Audits', SERVICES[3]),
];

// From md up, they're drawers in a cabinet — same order as the plaques.
const DRAWERS = [
  { front: 'services-landing-pages-front.svg', label: 'Landing Pages service' },
  { front: 'services-frontend-front.svg', label: 'Frontend service' },
  { front: 'services-audits-front.svg', label: 'Audits service' },
].map((drawer, index) => ({ ...drawer, href: PLAQUES[index].href }));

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

  // The front desk is /services; each plaque is /services/<slug>.
  const { sub } = useRoomPath();
  const selectedPlaque = PLAQUES.findIndex(({ slug }) => slug === sub);
  const current = selectedPlaque === -1 ? null : PLAQUES[selectedPlaque];
  // Remembered so the mobile carousel reopens on the plaque just visited.
  const [lastPlaque, setLastPlaque] = useState(Math.max(selectedPlaque, 0));

  const openPlaque = (index: number) => {
    setLastPlaque(index);
    goTo(PLAQUES[index].href);
  };

  return (
    <div className="flex flex-col gap-2">
      {/* Intro + divider only on the front desk (the cabinet/plaques view) — each
          service page goes straight to its own copy. */}
      {!current && (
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
              <span className="font-semibold">Open each drawer</span> to get a feel for which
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

      {/* Drawers or plaques — pick one to see its copy, the breadcrumb/back link returns. */}
      {current ? (
        <div className="flex flex-col gap-3">
          <RoomHeader
            rootLabel="Office"
            currentLabel={current.label}
            backLabel="Back to the front desk"
            onBack={() => goTo('/services')}
          />
          <ServiceRoom service={current.service} />
        </div>
      ) : (
        <>
          <div className="hidden pt-5 md:block">
            <DrawerCabinet drawers={DRAWERS} onSelect={openPlaque} />
          </div>
          <div className="md:hidden">
            <WallPicker
              items={PLAQUES}
              onSelect={openPlaque}
              initialIndex={lastPlaque}
              effect="plaque"
              playOnTap
              mobileItemClassName="max-w-[9rem]"
            />
          </div>
        </>
      )}

      {SHOW_TABS && (
        <>
          <ScrollTabs
            tabs={SERVICES.map(({ icon, title }) => ({ label: title, icon }))}
            activeIndex={activeIndex}
            onChange={setActiveIndex}
          />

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
