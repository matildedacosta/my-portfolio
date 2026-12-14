'use client';

import { X } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';

interface ModalProps {
  onClose: () => void;
  title?: string;
  /** Shows a "• Room N" label in the primary color before the title. */
  roomNumber?: number;
  /** Extra classes for the modal's root element. */
  className?: string;
  /**
   * Keep the lg+ dialog at a constant height instead of auto-sizing to its
   * content — useful for content whose height changes as you interact with
   * it (pagination, tabs, an accordion) so the dialog doesn't grow/shrink
   * under you. `true` uses the standard 85vh; `'compact'` is for content
   * that doesn't need a modal as big as the others. `'tall'` still sizes to
   * its content, but may use almost the whole screen before it scrolls.
   */
  fixedHeight?: boolean | 'compact' | 'tall';
  children?: React.ReactNode;
}

const FIXED_HEIGHT_CLASSES = {
  compact: 'lg:h-[55vh]',
  full: 'lg:h-[85vh]',
  tall: 'lg:h-auto lg:max-h-[calc(100dvh-2rem)]',
  auto: 'lg:h-auto lg:max-h-[85vh]',
};

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])';

// Mount it to open it, unmount it to close it. It renders in place rather
// than through a portal, so a room opened from its URL is part of the server
// HTML that search engines read. Keep it outside any element with a
// transform/filter/backdrop-filter, or `fixed` stops covering the viewport.
export function Modal({
  onClose,
  title,
  roomNumber,
  className = '',
  fixedHeight = false,
  children,
}: ModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  // Read through a ref so a new onClose on every render doesn't re-run the
  // effect below (which would keep pulling focus back to the panel).
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    const panel = panelRef.current;
    // Focus moves into the dialog on open and back to whatever opened it
    // (e.g. the nav link) on close.
    const previouslyFocused = document.activeElement as HTMLElement | null;
    panel?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key !== 'Tab' || !panel) return;

      // Keep Tab / Shift+Tab cycling inside the dialog. Elements hidden at
      // this breakpoint (display: none) have no client rects, so skip them.
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.getClientRects().length > 0
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && (active === first || active === panel)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, []);

  return (
    <div className={`fixed inset-0 z-[1000] flex items-center justify-center ${className}`}>
      {/* Backdrop */}
      <div
        className="modal-backdrop-in absolute inset-0 bg-black/40"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Panel — full screen on mobile/small tablet, contained dialog from lg up */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={`modal-panel-in relative flex h-full w-full flex-col bg-off-white outline-none lg:w-auto lg:min-w-[32rem] lg:max-w-[54rem] lg:rounded-2xl xl:max-w-[68rem] ${
          FIXED_HEIGHT_CLASSES[fixedHeight === true ? 'full' : fixedHeight || 'auto']
        }`}
      >
        {/* Sticky header — title (with the "Room" label) and close button stay put while content scrolls */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-surface bg-off-white px-6 py-4 lg:px-8 lg:py-5">
          {title && (
            <h2
              id={titleId}
              className="flex items-center gap-2 text-base font-semibold text-black md:text-lg lg:text-xl"
            >
              {roomNumber !== undefined && (
                <>
                  <span className="text-primary">Room {roomNumber}</span>
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                </>
              )}
              <span>{title}</span>
            </h2>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="shrink-0 text-black/60 transition-colors hover:text-black"
          >
            <X size={22} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-6 pt-4 pb-6 lg:px-8 lg:pt-5 lg:pb-8 xl:px-10 xl:pt-6 xl:pb-10">
          {children}
        </div>
      </div>
    </div>
  );
}
