import type { Metadata } from 'next';
import { Rubik_Doodle_Shadow, Rubik_Glitch } from 'next/font/google';

export const metadata: Metadata = {
  icons: { icon: '/digitalcasa-favicon-keys.svg' },
};

// "digitalcasa" stays on Rubik Doodle Shadow — that's a staple, not part of
// this font experiment.
const rubikDoodleShadow = Rubik_Doodle_Shadow({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-draft-logo',
});

// Heading font under evaluation — currently only applied to the hero
// phrase; may extend to modal headings once approved.
const rubikGlitch = Rubik_Glitch({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-draft-heading',
});

export default function HomeDraftLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`digitalcasa-cursor ${rubikDoodleShadow.variable} ${rubikGlitch.variable}`}>
      {children}
    </div>
  );
}
