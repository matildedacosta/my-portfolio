'use client';

import { references } from '@/utils/data/references';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

// How many testimonials show per page — adjust per breakpoint once reviewed.
const PAGE_SIZE = 3;
const PAGE_COUNT = Math.ceil(references.length / PAGE_SIZE);

// Round photo next to the name, or the person's initials until there's one.
function Avatar({ name, photo }: { name: string; photo?: string }) {
  if (photo) {
    return (
      // Decorative: the name is right next to it.
      <Image
        src={photo}
        alt=""
        width={28}
        height={28}
        className="h-7 w-7 shrink-0 rounded-full object-cover"
      />
    );
  }

  const initials = name
    .split(' ')
    .filter((part) => /^[A-ZÀ-Ý]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <span
      aria-hidden="true"
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E1D2D6] text-[10px] font-semibold text-[#855866]"
    >
      {initials}
    </span>
  );
}

export function TestimonialsContent() {
  const [page, setPage] = useState(0);

  return (
    <div className="flex min-h-full flex-col justify-between gap-4">
      <div className="flex flex-col gap-4">
        <div>
          <h3 className="mb-1 text-base font-semibold text-black lg:text-lg">
            Hear from the people who&apos;ve worked with me
          </h3>
          <p className="text-sm font-light text-black/70 lg:text-base">
            I&apos;ve had the pleasure of working with people from all corners of the world and
            all kinds of backgrounds, from marketing, tech, design, finance, and everything in
            between. Here&apos;s a little book of words they&apos;ve kindly shared.
          </p>
        </div>

        <div className="h-px bg-primary/10" aria-hidden="true" />

        <div className="flex flex-col gap-4">
          {/* Every testimonial is in the page (so search engines read them all);
              the ones on other pages are just hidden. */}
          {references.map((reference, i) => (
            <div
              key={reference.name}
              hidden={Math.floor(i / PAGE_SIZE) !== page}
              className="flex flex-col gap-1.5 rounded-[8px] bg-[#F4EFF1] py-2 px-3 md:rounded-[10px] lg:rounded-[12px]"
            >
              <p className="text-sm leading-relaxed text-black">&ldquo;{reference.text}&rdquo;</p>
              <p className="flex flex-wrap items-center gap-1.5 text-xs text-black/70">
                <Avatar name={reference.name} photo={reference.photo} />
                <a
                  href={reference.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline"
                >
                  {reference.name}
                </a>
                <span className="h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                <span>
                  {reference.role} @ {reference.company}
                </span>
              </p>
            </div>
          ))}
        </div>
      </div>

      {PAGE_COUNT > 1 && (
        <div className="sticky bottom-0 flex items-center justify-end gap-4 bg-off-white pt-4">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(p - 1, 0))}
            disabled={page === 0}
            aria-label="Previous testimonials"
            className="text-primary transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronLeft size={22} />
          </button>
          <span className="text-xs tabular-nums text-black/60">
            {page + 1} / {PAGE_COUNT}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(p + 1, PAGE_COUNT - 1))}
            disabled={page === PAGE_COUNT - 1}
            aria-label="Next testimonials"
            className="text-primary transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  );
}
