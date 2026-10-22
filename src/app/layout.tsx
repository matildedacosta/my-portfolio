import type { Metadata } from 'next';
import './globals.css';

const TITLE = 'Digital Casa · Websites, Portfolios & Landing Pages by Matilde da Costa';
const DESCRIPTION =
  "Freelance web developer in Lisbon building marketing websites, portfolios, blogs and landing pages with intention, from start to launch. Let's build your digital home.";
const PREVIEW_TITLE = 'Digital Casa · Your digital home, built with intention';
const PREVIEW_DESCRIPTION =
  'Marketing websites, portfolios and landing pages, designed around what you want them to do. Freelance web development by Matilde da Costa, based in Lisbon.';
const PREVIEW_IMAGE = {
  url: '/og-image.png',
  width: 1200,
  height: 630,
  alt: 'Digital Casa: your digital home, built with intention. Websites, portfolios and landing pages.',
};

export const metadata: Metadata = {
  title: TITLE,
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
  authors: [{ name: 'Matilde da Costa' }],
  creator: 'Matilde da Costa',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.digitalcasa.pt',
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
  metadataBase: new URL('https://www.digitalcasa.pt'),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,600,700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="h-screen w-screen antialiased">{children}</body>
    </html>
  );
}
