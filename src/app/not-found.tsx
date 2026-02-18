import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background to-surface px-4">
      <div className="w-full text-center">
        <div className="mb-8">
          <h1 className="text-6xl font-bold text-black mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-black mb-4">Page Not Found</h2>
          <p className="text-black mb-8">
            Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
          </p>
        </div>

        <div className="space-y-4">
          <Link
            href="/"
            className="inline-block px-8 py-4 bg-linear-to-r from-primary to-primary text-white rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all"
          >
            Back to Home
          </Link>

          <div className="text-sm text-black/60 mt-6">
            <p>Looking for something specific?</p>
            <a
              href="mailto:matildecosta.freelancing@gmail.com"
              className="text-primary hover:underline"
            >
              Contact me
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
