import { Guestbook } from '@/components/home/Guestbook';
import { references } from '@/utils/data/references';

export function TestimonialsContent() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="mb-1 text-base font-semibold text-black lg:text-lg">
          Hear from the people who&apos;ve worked with me
        </h3>
        <p className="text-sm font-light text-black/70 lg:text-base">
          I&apos;ve had the pleasure of working with people from all corners of the world and
          all kinds of backgrounds, from marketing, tech, design, finance, and everything in
          between. Here&apos;s a little book of words they&apos;ve kindly shared.
        </p>
      </div>

      <div className="h-px bg-primary/10" aria-hidden="true" />

      <Guestbook references={references} />
    </div>
  );
}
