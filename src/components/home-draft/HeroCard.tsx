'use client';

import { useState } from 'react';
import { Modal } from '@/components/core/Modal';
import { AboutMeContent } from '@/components/home-draft/AboutMeContent';
import { ContactFormContent } from '@/components/home-draft/ContactFormContent';
import { NavPill } from '@/components/home-draft/NavPill';
import { TestimonialsContent } from '@/components/home-draft/TestimonialsContent';

const TOP_NAV_PRIMARY = ['About me', 'Services'];
const TOP_NAV_SECONDARY = ['Projects', 'Skills & experience'];
const BOTTOM_NAV = ['Testimonials', "Let's work together"];
// Below md, the two nav bars collapse into one full-width stacked column.
const ALL_NAV = [...TOP_NAV_PRIMARY, ...TOP_NAV_SECONDARY, ...BOTTOM_NAV];

export function HeroCard() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isTestimonialsOpen, setIsTestimonialsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const onNavClick = (label: string) => {
    if (label === 'About me') return () => setIsAboutOpen(true);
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
        title="Let's talk"
        roomNumber={6}
        className="digitalcasa-cursor"
      >
        <ContactFormContent />
      </Modal>

      {/* Upper nav bar — kept visible on mobile for the accent bg, but empty there; buttons only show md and up (they move to the stacked column below on mobile) */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-b border-surface bg-[#F4EFF1] px-4 py-2 lg:gap-3 lg:px-6 lg:py-0">
        {[...TOP_NAV_PRIMARY, ...TOP_NAV_SECONDARY].map((label) => (
          <NavPill
            key={label}
            label={label}
            onClick={onNavClick(label)}
            className="hidden md:inline-block"
          />
        ))}
      </div>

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
          className="mx-auto max-w-[17rem] text-center text-2xl uppercase leading-tight tracking-wider text-[#855866] md:max-w-[22rem] md:text-3xl lg:max-w-[34rem] lg:text-5xl"
          style={{ fontFamily: 'var(--font-draft-heading)' }}
        >
          Let&apos;s build
          <br />a digital home
          <br />for your business
        </h1>
      </div>

      {/* Lower nav bar — md and up only */}
      <div className="hidden flex-wrap items-center justify-center gap-2 border-t border-surface bg-[#F4EFF1] px-4 py-2 md:flex lg:gap-3 lg:px-6 lg:py-0">
        {BOTTOM_NAV.map((label) => (
          <NavPill key={label} label={label} onClick={onNavClick(label)} />
        ))}
      </div>

      {/* Mobile-only: every nav link, stacked in one full-width column below the hero content */}
      <div className="flex flex-col gap-1.5 border-t border-surface bg-[#F4EFF1] px-3 py-3 md:hidden">
        {ALL_NAV.map((label) => (
          <NavPill
            key={label}
            label={label}
            onClick={onNavClick(label)}
            className="w-full"
          />
        ))}
      </div>
    </div>
  );
}
