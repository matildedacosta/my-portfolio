'use client';

import { useState } from 'react';
import { Modal } from '@/components/core/Modal';
import { AboutMeContent } from '@/components/home-draft/AboutMeContent';

const TOP_NAV_PRIMARY = ['About me', 'Services'];
const TOP_NAV_SECONDARY = ['Projects', 'Skills & experience'];
const BOTTOM_NAV = ['Testimonials', "Let's work together"];
// Below md, the two nav bars collapse into one full-width stacked column.
const ALL_NAV = [...TOP_NAV_PRIMARY, ...TOP_NAV_SECONDARY, ...BOTTOM_NAV];

function NavPill({
  label,
  className = '',
  onClick,
}: {
  label: string;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`whitespace-nowrap rounded-none bg-[#FDFDFD]/75 px-2 py-1.5 text-[11px] font-medium uppercase tracking-wide shadow-[2px_1px_0_0_#E1D2D6] transition-opacity hover:opacity-70 md:px-2.5 md:py-1.5 md:text-xs md:shadow-[3px_1.5px_0_0_#E1D2D6] lg:px-3 lg:py-2 lg:text-sm lg:shadow-[4px_2px_0_0_#E1D2D6] ${className}`}
    >
      {label}
    </button>
  );
}

export function HeroCard() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  const onNavClick = (label: string) =>
    label === 'About me' ? () => setIsAboutOpen(true) : undefined;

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
      <div className="flex flex-1 items-center justify-center px-5 py-6 md:px-7 md:py-8 lg:px-10 lg:py-10">
        <h1
          className="mx-auto max-w-[17rem] text-center text-2xl uppercase leading-tight tracking-tight md:max-w-[22rem] md:text-3xl lg:max-w-[34rem] lg:text-5xl"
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
          <NavPill key={label} label={label} />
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
