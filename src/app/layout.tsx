import type { Metadata } from 'next';
import { DM_Sans, Plus_Jakarta_Sans } from 'next/font/google';
import { HOME_TITLE, PREVIEW_IMAGE, SITE_URL } from '@/utils/data/pages';
import './globals.css';

// Self-hosted by Next.js (no request to Google, no render-blocking stylesheet).
// Same weights as before; globals.css points --font-sans/--font-heading here.
const dmSans = DM_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-dm-sans',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
  variable: '--font-plus-jakarta-sans',
});

const DESCRIPTION =
  "Freelance web developer in Lisbon building marketing websites, portfolios, blogs and landing pages with intention, from start to launch. Let's build your digital home.";
const PREVIEW_TITLE = 'Digital Casa · Your digital home, built with intention';
const PREVIEW_DESCRIPTION =
  'Marketing websites, portfolios and landing pages, designed around what you want them to do. Freelance web development by Digital Casa, based in Lisbon.';

export const metadata: Metadata = {
  title: HOME_TITLE,
  description: DESCRIPTION,
  // Plain-language terms people use when looking for someone to build their
  // site (Google ignores this tag, but other engines and tools still read it).
  keywords: [
    'web designer',
    'website designer',
    'freelance web designer',
    'freelance web developer',
    'build a website',
    'website for my business',
    'small business website',
    'portfolio website',
    'personal website',
    'personal brand website',
    'website for artists',
    'website for musicians',
    'landing page design',
    'marketing website',
    'website redesign',
    'custom website',
    'web designer Lisbon',
    'web designer Portugal',
  ],
  // The name stays in hidden metadata only (here and in the structured data),
  // so searching for it still finds the site without it showing on the page.
  authors: [{ name: 'Matilde da Costa' }],
  creator: 'Matilde da Costa',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    title: PREVIEW_TITLE,
    description: PREVIEW_DESCRIPTION,
    siteName: 'Digital Casa',
    images: [PREVIEW_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: PREVIEW_TITLE,
    description: PREVIEW_DESCRIPTION,
    images: [PREVIEW_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${plusJakartaSans.variable}`}>
      <body className="h-screen w-screen antialiased">{children}</body>
    </html>
  );
}
