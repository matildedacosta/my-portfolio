import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Matilde da Costa - Product Frontend Developer',
  description:
    'Product Frontend Developer with 3+ years embedded in startup and product teams. I build in React, Next.js, and TypeScript — and bridge the gap between product decisions and technical execution. Based in Lisbon, available for remote projects worldwide.',
  keywords: [
    'product frontend developer',
    'freelance frontend developer',
    'react developer',
    'nextjs developer',
    'typescript developer',
    'web developer lisbon',
    'frontend engineer',
    'frontend project lead',
    'startup frontend developer',
    'framer developer',
  ],
  authors: [{ name: 'Matilde da Costa' }],
  creator: 'Matilde da Costa',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://matildedacosta.vercel.app',
    title: 'Matilde da Costa - Product Frontend Developer',
    description:
      'Product Frontend Developer with 3+ years in startup and product teams. Building in React, Next.js, and TypeScript — bridging product thinking and technical execution. Based in Lisbon, open to remote.',
    siteName: 'Matilde da Costa Portfolio',
    images: [
      {
        url: '/matilde-da-costa.jpg',
        width: 1200,
        height: 630,
        alt: 'Matilde da Costa - Product Frontend Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Matilde da Costa - Product Frontend Developer',
    description:
      'Product Frontend Developer with 3+ years in startup teams. React, Next.js, TypeScript. Based in Lisbon, open to remote.',
    images: ['/matilde-da-costa.jpg'],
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
  metadataBase: new URL('https://matildedacosta.vercel.app'),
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
