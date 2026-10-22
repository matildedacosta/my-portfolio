'use client';

import { useState } from 'react';
import { Modal } from '@/components/core/Modal';
import { AboutMeContent } from '@/components/home-draft/AboutMeContent';
import { ContactFormContent } from '@/components/home-draft/ContactFormContent';
import { NavPill } from '@/components/home-draft/NavPill';
import { ProjectsContent } from '@/components/home-draft/ProjectsContent';
import { ServicesContent } from '@/components/home-draft/ServicesContent';
import { SkillsContent } from '@/components/home-draft/SkillsContent';
import { TaglineMarquee } from '@/components/home-draft/TaglineMarquee';
import { TestimonialsContent } from '@/components/home-draft/TestimonialsContent';

// All nav links live in the one bar below the hero content, in this order —
// stacked full-width on mobile, a wrapped row from md up. The bar above is
// kept as an empty accent strip at every breakpoint.
const ALL_NAV = [
  'About',
  'Projects',
  'Services',
  'Skills & Technologies',
  'Testimonials',
  "Let's work together",
];

export function HeroCard() {
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isProjectsOpen, setIsProjectsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);
  const [isTestimonialsOpen, setIsTestimonialsOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  const onNavClick = (label: string) => {
    if (label === 'About') return () => setIsAboutOpen(true);
    if (label === 'Projects') return () => setIsProjectsOpen(true);
    if (label === 'Services') return () => setIsServicesOpen(true);
    if (label === 'Skills & Technologies') return () => setIsSkillsOpen(true);
    if (label === 'Testimonials') return () => setIsTestimonialsOpen(true);
    if (label === "Let's work together") return () => setIsContactOpen(true);
    return undefined;
  };

  return (
    <div className="relative z-10 mx-auto flex w-full flex-col overflow-hidden rounded-[8px] border border-[#F4EFF1] bg-[#FDFDFD]/20 shadow-[2px_2px_4px_0_#C7A6AF] backdrop-blur-lg backdrop-saturate-150 md:max-w-[75%] md:rounded-[10px] md:shadow-[3px_3px_6px_0_#C7A6AF] lg:max-w-4xl lg:rounded-[12px] lg:shadow-[4px_4px_8px_0_#C7A6AF]">
      <Modal
        isOpen={isAboutOpen}
        onClose={() => setIsAboutOpen(false)}
        title="About"
        roomNumber={1}
        className="digitalcasa-cursor"
      >
        <AboutMeContent />
      </Modal>

      <Modal
        isOpen={isProjectsOpen}
        onClose={() => setIsProjectsOpen(false)}
        title="Projects"
        roomNumber={2}
        className="digitalcasa-cursor"
      >
        <ProjectsContent />
      </Modal>

      <Modal
        isOpen={isServicesOpen}
        onClose={() => setIsServicesOpen(false)}
        title="Services"
        roomNumber={3}
        className="digitalcasa-cursor"
      >
        <ServicesContent />
      </Modal>

      <Modal
        isOpen={isSkillsOpen}
        onClose={() => setIsSkillsOpen(false)}
        title="Skills & Technologies"
        roomNumber={4}
        className="digitalcasa-cursor"
        fixedHeight
      >
        <SkillsContent />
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
              fontFamily: 'var(--font-draft-heading)',
              // Scales with the container's own width (not the viewport), so
              // the longest line always spans roughly the same share of it
              // and never has to wrap further or overflow at any screen
              // size. Recalibrated for the longer of the two lines below
              // ("Let's build a digital home", 27 characters) now that the
              // phrase breaks in two instead of being one long line.
              fontSize: 'clamp(0.6rem, 4.2cqw, 2.5rem)',
            }}
          >
            <span className="whitespace-nowrap">Let&apos;s build a digital home</span>
            <br />
            <span className="whitespace-nowrap">for your business</span>
          </h1>

          <p className="text-[10px] font-medium text-[#855866]  lg:text-xs">
           From Marketing Websites, to Web Apps, and More.
          </p>
        </div>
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
