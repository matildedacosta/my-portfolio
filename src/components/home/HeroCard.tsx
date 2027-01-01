'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { Modal } from '@/components/core/Modal';
import { AboutMeContent } from '@/components/home/AboutMeContent';
import { ContactFormContent } from '@/components/home/ContactFormContent';
import { HowItWorksContent } from '@/components/home/HowItWorksContent';
import { NavPill } from '@/components/home/NavPill';
import { ProjectsContent } from '@/components/home/ProjectsContent';
import { ServicesContent } from '@/components/home/ServicesContent';
import { SkillsContent } from '@/components/home/SkillsContent';
import { TaglineMarquee } from '@/components/home/TaglineMarquee';
import { TestimonialsContent } from '@/components/home/TestimonialsContent';
import { goTo, linkTo, useRoomPath } from '@/components/home/navigation';
import { getPage, HOME_TITLE, SITE_NAME, type RoomSlug } from '@/utils/data/pages';

// The rooms, in nav order (their number is their position). All nav links
// live in the one bar below the hero content — stacked full-width on mobile,
// a wrapped row from md up. Each room has its own URL (/about, /projects…),
// and the open room is whichever one the URL names.
const ROOMS: {
  slug: RoomSlug;
  label: string;
  title: string;
  Content: () => React.ReactNode;
  fixedHeight?: boolean | 'tall';
}[] = [
  { slug: 'about', label: 'About', title: 'About', Content: AboutMeContent },
  { slug: 'projects', label: 'Projects', title: 'Projects', Content: ProjectsContent },
  { slug: 'services', label: 'Services', title: 'Services', Content: ServicesContent },
  {
    slug: 'how-it-works',
    label: 'How it works',
    title: 'How it works',
    Content: HowItWorksContent,
    fixedHeight: 'tall',
  },
  {
    slug: 'skills',
    label: 'Skills & Tools',
    title: 'Skills & Tools',
    Content: SkillsContent,
    fixedHeight: true,
  },
  {
    slug: 'testimonials',
    label: 'Testimonials',
    title: 'Testimonials',
    Content: TestimonialsContent,
    fixedHeight: 'tall',
  },
  { slug: 'contact', label: 'Contact', title: 'Contact', Content: ContactFormContent },
];

// The server sets the right title when a URL is loaded; moving between rooms
// in the page doesn't reload it, so keep the tab title in step here.
function useDocumentTitle() {
  const pathname = usePathname();
  useEffect(() => {
    const page = getPage(pathname);
    if (page) document.title = page.title ? `${page.title} · ${SITE_NAME}` : HOME_TITLE;
  }, [pathname]);
}

export function HeroCard() {
  const { room } = useRoomPath();
  const activeIndex = ROOMS.findIndex(({ slug }) => slug === room);
  const active = activeIndex === -1 ? null : ROOMS[activeIndex];
  useDocumentTitle();

  return (
    <>
      {/* Outside the card below: its backdrop-blur would otherwise trap the
          modal's fixed positioning inside the card. */}
      {active && (
        <Modal
          key={active.slug}
          onClose={() => goTo('/')}
          title={active.title}
          roomNumber={activeIndex + 1}
          className="digitalcasa-cursor"
          fixedHeight={active.fixedHeight}
        >
          <active.Content />
        </Modal>
      )}

      <div className="relative z-10 mx-auto flex w-full flex-col overflow-hidden rounded-[8px] border border-[#F4EFF1] bg-[#FDFDFD]/20 shadow-[2px_2px_4px_0_#C7A6AF] backdrop-blur-lg backdrop-saturate-150 md:max-w-[75%] md:rounded-[10px] md:shadow-[3px_3px_6px_0_#C7A6AF] lg:max-w-4xl lg:rounded-[12px] lg:shadow-[4px_4px_8px_0_#C7A6AF]">
      {/* Upper nav bar — all nav links live in the bar below, this one just carries the tagline as a continuous scrolling loop */}
      <TaglineMarquee />

      {/* Main container */}
      <div
        className="flex flex-1 items-center justify-center px-5 py-6 md:px-7 md:py-8 lg:px-10 lg:py-10"
        style={{
          // Very subtle wash in the same color as the top/bottom nav bars
          // (#F4EFF1), rather than a blur, so the photo still reads clearly.
          backgroundImage:
            "linear-gradient(rgba(244, 239, 241, 0.75), rgba(244, 239, 241, 0.75)), url('/home-textures/brick-wall-texture.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          // Lets the heading size itself off this div's own width (see cqw
          // below) instead of the viewport, so it scales correctly even once
          // the card's max-width caps out and stops tracking the viewport.
          containerType: 'inline-size',
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <h1
            className="text-center uppercase leading-tight tracking-wider text-[#855866]"
            style={{
              fontFamily: 'var(--font-home-heading)',
              // Scales with the container's own width (not the viewport), so
              // the longest line always spans roughly the same share of it
              // and never has to wrap further or overflow at any screen
              // size. Recalibrated for the longer of the two lines below
              // ("Let's build a digital home", 27 characters) now that the
              // phrase breaks in two instead of being one long line.
              fontSize: 'clamp(0.75rem, 4.2cqw, 2.5rem)',
            }}
          >
            <span className="whitespace-nowrap">Let&apos;s build a digital home</span>
            <br />
            <span className="whitespace-nowrap">for your business</span>
          </h1>

          <p className="text-center text-xs font-medium text-[#855866]">
            Websites, landing pages &amp; web apps by Matilde da Costa, freelance web developer
            in Lisbon.
          </p>
        </div>
      </div>

      {/* All nav links — stacked full-width column on mobile, a wrapped row from md up */}
      <div className="flex flex-col gap-1.5 border-t border-surface bg-[#F4EFF1] px-3 py-3 md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-2 md:px-4 md:py-2 lg:gap-3 lg:px-6 lg:py-2">
        {ROOMS.map(({ slug, label }) => (
          <NavPill
            key={slug}
            label={label}
            href={`/${slug}`}
            onClick={linkTo(`/${slug}`)}
            className="w-full md:w-auto"
          />
        ))}
      </div>
    </div>
    </>
  );
}
