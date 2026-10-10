'use client';

import { useState } from 'react';
import { Modal } from '@/components/core/Modal';
import { AboutMeContent } from '@/components/home-draft/AboutMeContent';
import { ContactFormContent } from '@/components/home-draft/ContactFormContent';
import { NavPill } from '@/components/home-draft/NavPill';
import { TaglineMarquee } from '@/components/home-draft/TaglineMarquee';
import { TestimonialsContent } from '@/components/home-draft/TestimonialsContent';

// All nav links live in the one bar below the hero content, in this order —
// stacked full-width on mobile, a wrapped row from md up. The bar above is
// kept as an empty accent strip at every breakpoint.
const ALL_NAV = ['About', 'Services', 'Projects', 'Skills & experience', 'Testimonials', "Let's work together"];

export function HeroCard() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isTestimonialsOpen, setIsTestimonialsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const onNavClick = (label: string) => {
    if (label === 'About') return () => setIsAboutOpen(true);
    if (label === 'Testimonials') return () => setIsTestimonialsOpen(true);
    if (label === "Let's work together") return () => setIsContactOpen(true);
    return undefined;
  };

  return (
    <div className="relative z-10 mx-auto flex w-full flex-col overflow-hidden rounded-[8px] border border-[#F4EFF1] bg-[#FDFDFD]/20 shadow-[2px_2px_4px_0_#C7A6AF] backdrop-blur-lg backdrop-saturate-150 md:max-w-[75%] md:rounded-[10px] md:shadow-[3px_3px_6px_0_#C7A6AF] lg:max-w-4xl lg:rounded-[12px] lg:shadow-[4px_4px_8px_0_#C7A6AF]">
      <Modal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        title="About Me"
        roomNumber={1}
        className="digitalcasa-cursor"
      >
        <AboutMeContent />
      </Modal>

      <Modal
        isOpen={isTestimonialsOpen}
        onClose={() => setIsTestimonialsOpen(false)}
        title="Testimonials"
        roomNumber={5}
        className="digitalcasa-cursor"
        fixedHeight
      >
        <TestimonialsContent />
      </Modal>

      <Modal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        title="Contact"
        roomNumber={6}
        className="digitalcasa-cursor"
      >
        <ContactFormContent />
      </Modal>

      {/* Upper nav bar — all nav links live in the bar below, this one just carries the tagline as a continuous scrolling loop */}
      <TaglineMarquee />

      {/* Main container */}
      <div
        className="flex flex-1 items-center justify-center px-5 py-6 md:px-7 md:py-8 lg:px-10 lg:py-10"
        style={{
          // Very subtle wash in the same color as the top/bottom nav bars
          // (#F4EFF1), rather than a blur, so the photo still reads clearly.
          backgroundImage:
            "linear-gradient(rgba(244, 239, 241, 0.75), rgba(244, 239, 241, 0.75)), url('/home-draft-textures/brick-wall-texture.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <h1
          className="mx-auto max-w-[20rem] text-center text-xl uppercase leading-tight tracking-wider text-[#855866] md:max-w-[22rem] md:text-3xl lg:max-w-[40rem] lg:text-5xl"
          style={{ fontFamily: 'var(--font-draft-heading)' }}
        >
          Let&apos;s build
          <br />a digital home
          <br />for your business
        </h1>
      </div>

      {/* All nav links — stacked full-width column on mobile, a wrapped row from md up */}
      <div className="flex flex-col gap-1.5 border-t border-surface bg-[#F4EFF1] px-3 py-3 md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-2 md:px-4 md:py-2 lg:gap-3 lg:px-6 lg:py-2">
        {ALL_NAV.map((label) => (
          <NavPill
            key={label}
            label={label}
            onClick={onNavClick(label)}
            className="w-full md:w-auto"
          />
        ))}
      </div>
    </div>
  );
}
