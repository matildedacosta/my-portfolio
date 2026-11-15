'use client';

import { Pause, Play } from 'lucide-react';
import { useState, useSyncExternalStore } from 'react';

const TAGLINE_PHRASES = [
  'Designing with intention',
  'Building with precision',
  'Sharing with those who care',
];

// Ends with a trailing separator so repeating this string back-to-back reads
// as one continuous loop — a dot between every phrase, including every seam
// where it repeats.
const TAGLINE = `${TAGLINE_PHRASES.join(' · ')} · `;

// How many copies the track holds. This has to be enough that the track
// stays wider than the container on any screen size — 2 copies looks fine on
// a narrow mobile bar, but on a wide desktop container the viewport runs out
// of content partway through the scroll (you'd see blank space) because
// there isn't a third copy waiting to come into view.
const REPEAT_COUNT = 6;

// One copy's width as a fraction of the whole track — shifting by exactly
// this much is what makes the loop seamless, and computing it from
// REPEAT_COUNT keeps the two values from ever drifting out of sync.
const MARQUEE_SHIFT = `${-100 / REPEAT_COUNT}%`;

// False on the server and during hydration, true afterwards.
const subscribe = () => () => {};
const useHasMounted = () =>
  useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );

// The copies are only added in the browser, so the server HTML (what search
// engines read) has the tagline once instead of six times in a row.
// Anything that moves for more than 5 seconds needs a way to stop it, so there's
// a pause button (and hovering pauses it too). With reduced motion turned on
// in the system settings it never moves, so the button isn't shown.
export function TaglineMarquee() {
  const hasMounted = useHasMounted();
  const [paused, setPaused] = useState(false);

  return (
    <div className="marquee flex items-center border-b border-surface bg-[#F4EFF1] text-xs font-normal text-[#5a3a44cc]">
      <span className="sr-only">{TAGLINE_PHRASES.join(' · ')}</span>
      <div className="flex-1 overflow-hidden py-3">
        <div
          className={`w-max whitespace-nowrap ${hasMounted ? 'marquee-track' : ''} ${paused ? 'marquee-paused' : ''}`}
          style={{ '--marquee-shift': MARQUEE_SHIFT } as React.CSSProperties}
          aria-hidden="true"
        >
          {TAGLINE.repeat(hasMounted ? REPEAT_COUNT : 1)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play tagline animation' : 'Pause tagline animation'}
        className="shrink-0 self-stretch px-3 transition-opacity hover:opacity-70 motion-reduce:hidden"
      >
        {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
      </button>
    </div>
  );
}
