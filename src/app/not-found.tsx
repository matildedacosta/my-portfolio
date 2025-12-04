import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-ivory to-soft-gray px-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-deep-navy mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-deep-navy-light mb-4">Page Not Found</h2>
          <p className="text-gray-600 mb-8">
            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-gradient-to-r from-dusty-rose to-dusty-rose-dark text-white rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all"
          >
            Back to Home
          </Link>

          <div className="text-sm text-gray-500 mt-6">
            <p>Looking for something specific?</p>
            <a
              href="mailto:matildecosta.freelancing@gmail.com"
              className="text-dusty-rose hover:underline"
            >
              Contact me
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
