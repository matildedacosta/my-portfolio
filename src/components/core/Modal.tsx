'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  /** Shows a "• Room N" label in the primary color before the title. */
  roomNumber?: number;
  /**
   * Extra classes for the portal's root element. The modal renders into
   * `document.body` via a portal, outside whatever DOM subtree it was
   * opened from — so page-scoped classes (e.g. a custom-cursor scope) need
   * to be re-applied here to still reach the modal's content.
   */
  className?: string;
  /**
   * Keep the lg+ dialog at a constant height instead of auto-sizing to its
   * content — useful for content whose height changes as you interact with
   * it (pagination, tabs, an accordion) so the dialog doesn't grow/shrink
   * under you. `true` uses the standard 85vh; `'compact'` is for content
   * that doesn't need a modal as big as the others.
   */
  fixedHeight?: boolean | 'compact';
  children?: React.ReactNode;
}

const FIXED_HEIGHT_CLASSES = {
  compact: 'lg:h-[55vh]',
  full: 'lg:h-[85vh]',
  auto: 'lg:h-auto lg:max-h-[85vh]',
};

export function Modal({
  isOpen,
  onClose,
  title,
  roomNumber,
  className = '',
  fixedHeight = false,
  children,
}: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  // `isOpen` starts false, so this only ever becomes true from a client-side
  // interaction — by then we're guaranteed to be in the browser, so it's safe
  // to touch `document` here without the SSR/hydration dance.
  if (!isOpen) return null;

  return createPortal(
    <div className={`fixed inset-0 z-[1000] flex items-center justify-center ${className}`}>
      {/* Backdrop */}
      <div
        className="modal-backdrop-in absolute inset-0 bg-black/40"
        aria-hidden="true"
        onClick={onClose}
      />

      {/* Panel — full screen on mobile/small tablet, contained dialog from lg up */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={`modal-panel-in relative flex h-full w-full flex-col bg-off-white lg:w-auto lg:min-w-[32rem] lg:max-w-[54rem] lg:rounded-2xl xl:max-w-[68rem] ${
          FIXED_HEIGHT_CLASSES[fixedHeight === 'compact' ? 'compact' : fixedHeight ? 'full' : 'auto']
        }`}
      >
        {/* Sticky header — title (with the "Room" label) and close button stay put while content scrolls */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-surface bg-off-white px-6 py-4 lg:px-8 lg:py-5">
          {title && (
            <h2 className="flex items-center gap-2 text-base font-semibold text-black md:text-lg lg:text-xl">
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
    </div>,
    document.body
  );
}
