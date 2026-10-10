'use client';

import { X } from 'lucide-react';
import { useEffect } from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children?: React.ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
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
    <div className="fixed inset-0 z-[1000] flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" onClick={onClose} />

      {/* Panel — full screen on mobile/small tablet, contained dialog from lg up */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative flex h-full w-full flex-col overflow-y-auto bg-off-white p-6 lg:h-auto lg:max-h-[85vh] lg:w-auto lg:min-w-[28rem] lg:max-w-2xl lg:rounded-2xl lg:p-8"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 text-black/60 transition-colors hover:text-black"
        >
          <X size={22} />
        </button>

        {title && <h2 className="mb-4 pr-8 text-xl font-semibold text-black">{title}</h2>}
        {children}
      </div>
    </div>,
    document.body
  );
}
