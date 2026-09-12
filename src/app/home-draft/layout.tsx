import type { Metadata } from 'next';
import { Rubik_Doodle_Shadow, Rubik_Scribble } from 'next/font/google';

export const metadata: Metadata = {
  icons: { icon: '/digitalcasa-favicon-keys.svg' },
};

const rubikDoodleShadow = Rubik_Doodle_Shadow({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-draft-logo',
});

const rubikScribble = Rubik_Scribble({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-draft-heading',
});

export default function HomeDraftLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`digitalcasa-cursor ${rubikDoodleShadow.variable} ${rubikScribble.variable}`}>
      {children}
    </div>
  );
}
