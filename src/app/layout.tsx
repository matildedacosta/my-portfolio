import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Matilde da Costa - Frontend Freelancer',
  description:
    'Freelance Frontend Developer portfolio - A collection of my projects, technical skills, and creative solutions.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=Fraunces:ital,wght@0,300;0,400;0,500;0,600;0,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="h-screen w-screen antialiased">{children}</body>
    </html>
  );
}
