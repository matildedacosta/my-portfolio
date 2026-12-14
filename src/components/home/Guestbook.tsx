'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState, useSyncExternalStore } from 'react';
import { linkTo } from '@/components/home/navigation';
import type { Reference } from '@/utils/data/references';

// Must match the breakpoint of the open spread in globals.css (.gb-*).
const SPREAD_QUERY = '(min-width: 768px)';
const SWIPE_MIN_PX = 40;
const CONTACT_PATH = '/contact';

type Page = { kind: 'entry'; reference: Reference } | { kind: 'blank' } | { kind: 'invitation' };
type Direction = 1 | -1;

// One testimonial per page, and an invitation to work together on the last.
// On the two-page spread the invitation always goes on a right-hand page, with
// a blank one before it when needed.
function buildPages(references: Reference[], isSpread: boolean): Page[] {
  const pages: Page[] = references.map((reference) => ({ kind: 'entry', reference }));
  if (isSpread && pages.length % 2 === 0) pages.push({ kind: 'blank' });
  pages.push({ kind: 'invitation' });
  return pages;
}

function useIsSpread() {
  return useSyncExternalStore(
    (onChange) => {
      const query = window.matchMedia(SPREAD_QUERY);
      query.addEventListener('change', onChange);
      return () => query.removeEventListener('change', onChange);
    },
    () => window.matchMedia(SPREAD_QUERY).matches,
    () => false
  );
}

function getInitials(name: string) {
  return name
    .split(' ')
    .filter((part) => /^[A-ZÀ-Ý]/.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('');
}

function Entry({ reference }: { reference: Reference }) {
  return (
    <>
      <div className="gb-qmark" aria-hidden="true">
        &ldquo;
      </div>
      <blockquote className="gb-quote">{reference.text}</blockquote>
      <div className="gb-sign">
        <span className="gb-avatar" aria-hidden="true">
          {getInitials(reference.name)}
        </span>
        <div className="gb-who">
          <a href={reference.link} target="_blank" rel="noopener noreferrer" className="gb-name">
            {reference.name}
          </a>
          <span className="gb-role">
            {reference.role} @ {reference.company}
          </span>
        </div>
      </div>
    </>
  );
}

function Invitation() {
  return (
    <div className="gb-cta-body">
      <p className="gb-cta-title">
        This page is waiting
        <br />
        for your words.
      </p>
      <p className="gb-cta-text">Let&apos;s build something worth writing about.</p>
      <div className="gb-sigline" aria-hidden="true">
        &times;
      </div>
      <a href={CONTACT_PATH} onClick={linkTo(CONTACT_PATH)} className="gb-cta-btn">
        Let&apos;s work together
      </a>
    </div>
  );
}

// The guestbook in the Testimonials room: an open spread from md up, a single
// page on mobile. Turned with the folded corners, the pager, or a swipe.
// Every page is in the HTML (so search engines read them all) and CSS shows
// only the open ones.
export function Guestbook({ references }: { references: Reference[] }) {
  const isSpread = useIsSpread();
  const [current, setCurrent] = useState(0);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const bookRef = useRef<HTMLElement>(null);

  const pages = buildPages(references, isSpread);
  const perView = isSpread ? 2 : 1;
  // Crossing the breakpoint keeps the reader on the spread with their page.
  const index = Math.min(current, pages.length - 1);
  const first = Math.floor(index / perView) * perView;
  const last = Math.min(first + perView, pages.length) - 1;
  const isFirst = first === 0;
  const isLast = last === pages.length - 1;

  const turn = (direction: Direction) => {
    if (direction === -1 ? isFirst : isLast) return;
    const next = first + direction * perView;
    setCurrent(next);

    // The button just used goes away at either end of the book; hand its focus
    // to the opposite one so keyboard users aren't sent back to the start.
    const focused = document.activeElement;
    const reachedEnd = next === 0 || next + perView >= pages.length;
    if (reachedEnd && focused instanceof HTMLElement && focused.dataset.turner) {
      const opposite = `[data-turner="${focused.dataset.turner}"][data-direction="${-direction}"]`;
      requestAnimationFrame(() => bookRef.current?.querySelector<HTMLElement>(opposite)?.focus());
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    // Only mostly horizontal drags turn the page.
    if (Math.abs(dx) >= SWIPE_MIN_PX && Math.abs(dx) > Math.abs(dy) * 1.5) turn(dx < 0 ? 1 : -1);
  };

  return (
    <section ref={bookRef} className="gb" aria-label="Guestbook">
      <div
        className="gb-book"
        onPointerDown={(e) => {
          if (e.pointerType !== 'mouse') swipeStart.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          swipeStart.current = null;
        }}
      >
        <div className="gb-edge gb-edge--back" aria-hidden="true" />
        <div className="gb-edge gb-edge--front" aria-hidden="true" />
        <div className="gb-cover">
          <div className="gb-spine" aria-hidden="true" />
          <div className="gb-ribbon" aria-hidden="true" />

          <div className="gb-pages">
            {pages.map((page, i) => {
              const Tag = page.kind === 'blank' ? 'div' : 'article';
              return (
                <Tag
                  key={page.kind === 'entry' ? page.reference.name : page.kind}
                  aria-hidden={page.kind === 'blank' || undefined}
                  className={`gb-page ${page.kind === 'invitation' ? 'gb-page--cta' : ''} ${
                    i === index ? 'is-current' : ''
                  } ${Math.floor(i / 2) === Math.floor(index / 2) ? 'is-spread' : ''}`}
                >
                  {i % 2 === 0 ? (
                    <p className="gb-runhead gb-runhead--guestbook">Guestbook</p>
                  ) : (
                    <p className="gb-runhead gb-runhead--logo">digitalcasa</p>
                  )}
                  {page.kind === 'entry' && <Entry reference={page.reference} />}
                  {page.kind === 'invitation' && <Invitation />}
                  <p className="gb-num">— {i + 1} —</p>
                </Tag>
              );
            })}
          </div>

          {!isFirst && (
            <button
              type="button"
              className="gb-fold gb-fold--prev"
              aria-label="Previous page"
              data-turner="corner"
              data-direction={-1}
              onClick={() => turn(-1)}
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d="M32 48 L0 16 L0 48 Z" fill="#F8F8F8" />
                <path d="M32 48 L0 16 L28 20 Z" className="gb-fold-flap" />
              </svg>
            </button>
          )}
          {!isLast && (
            <button
              type="button"
              className="gb-fold gb-fold--next"
              aria-label="Next page"
              data-turner="corner"
              data-direction={1}
              onClick={() => turn(1)}
            >
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d="M16 48 L48 16 L48 48 Z" fill="#F8F8F8" />
                <path d="M16 48 L48 16 L20 20 Z" className="gb-fold-flap" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <nav className="gb-pager" aria-label="Guestbook pages">
        <button
          type="button"
          aria-label="Previous page"
          data-turner="pager"
          data-direction={-1}
          disabled={isFirst}
          onClick={() => turn(-1)}
        >
          <ChevronLeft size={16} aria-hidden="true" />
          <span className="gb-btn-text">Previous page</span>
        </button>
        <span className="gb-count" aria-live="polite">
          {isSpread
            ? `Pages ${first + 1}–${last + 1} of ${pages.length}`
            : `Page ${first + 1} of ${pages.length}`}
        </span>
        <button
          type="button"
          aria-label="Next page"
          data-turner="pager"
          data-direction={1}
          disabled={isLast}
          onClick={() => turn(1)}
        >
          <span className="gb-btn-text">Next page</span>
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </nav>
    </section>
  );
}
