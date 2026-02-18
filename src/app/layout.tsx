import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Matilde da Costa - Freelance Frontend Developer',
  description:
    'Freelance Frontend Developer specializing in React, Next.js, and TypeScript. Building modern, accessible web applications with clean code and thoughtful design. Based in Lisbon, available for remote projects worldwide.',
  keywords: [
    'freelance frontend developer',
    'react developer',
    'nextjs developer',
    'typescript developer',
    'web developer lisbon',
    'freelance web developer',
    'frontend engineer',
    'react freelancer',
    'portfolio',
  ],
  authors: [{ name: 'Matilde da Costa' }],
  creator: 'Matilde da Costa',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://matildedacosta.vercel.app',
    title: 'Matilde da Costa - Freelance Frontend Developer',
    description:
      'Freelance Frontend Developer specializing in React, Next.js, and TypeScript. Building modern, accessible web applications with clean code and thoughtful design.',
    siteName: 'Matilde da Costa Portfolio',
    images: [
      {
        url: '/matilde-da-costa.JPG',
        width: 1200,
        height: 630,
        alt: 'Matilde da Costa - Freelance Frontend Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Matilde da Costa - Freelance Frontend Developer',
    description:
      'Freelance Frontend Developer specializing in React, Next.js, and TypeScript. Building modern, accessible web applications.',
    images: ['/matilde-da-costa.JPG'],
  },
  robots: {
    index: false, // Temporarily disabled for testing phase
    follow: false, // Temporarily disabled for testing phase
    googleBot: {
      index: false,
      follow: false,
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
