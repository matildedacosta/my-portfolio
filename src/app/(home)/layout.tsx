import { Fredericka_the_Great, Rubik_Doodle_Shadow, Rubik_Glitch } from 'next/font/google';

// "digitalcasa" stays on Rubik Doodle Shadow — that's a staple, not part of
// this font experiment.
const rubikDoodleShadow = Rubik_Doodle_Shadow({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-home-logo',
});

// Heading font under evaluation — currently only applied to the hero
// phrase; may extend to modal headings once approved.
const rubikGlitch = Rubik_Glitch({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-home-heading',
});

// Hand-drawn titles in the How it works room.
const frederickaTheGreat = Fredericka_the_Great({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-home-display',
});

export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      className={`digitalcasa-cursor ${rubikDoodleShadow.variable} ${rubikGlitch.variable} ${frederickaTheGreat.variable}`}
    >
      {children}
    </div>
  );
}
