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
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background to-surface px-4">
      <div className="w-full text-center">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-black mb-4">Something went wrong!</h1>
          <p className="text-black mb-8">
            Don't worry, it's not your fault. An unexpected error occurred. Please try again or
            contact me if the problem persists.
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={reset}
            className="inline-block px-8 py-4 bg-linear-to-r from-primary to-primary text-white rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all cursor-pointer"
          >
            Try Again
          </button>

          <div className="text-sm text-black/60 mt-6">
            <p>Still having issues?</p>
            <a
              href="mailto:matildecosta.freelancing@gmail.com"
              className="text-primary hover:underline"
            >
              Contact me directly
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
