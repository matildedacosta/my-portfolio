'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console in development
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-ivory to-soft-gray px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-deep-navy mb-4">Something went wrong!</h1>
          <p className="text-gray-600 mb-8">
            Don't worry, it's not your fault. An unexpected error occurred. Please try again or
            contact me if the problem persists.
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={reset}
            className="inline-block px-8 py-4 bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer"
          >
            Try Again
          </button>

          <div className="text-sm text-gray-500 mt-6">
            <p>Still having issues?</p>
            <a
              href="mailto:matildecosta.freelancing@gmail.com"
              className="text-dusty-rose hover:underline"
            >
              Contact me directly
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
