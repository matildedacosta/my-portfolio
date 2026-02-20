'use client';
import { references } from '@/utils/data/references';
import { ReferenceCarousel } from '../carousel/ReferencesCarousel';

export function References() {
  return (
    <section id="references" className="section-py bg-off-white flex flex-col items-center">
      <div className="section-container section-gap">
        <div className="text-center">
          <h2 className="text-black mb-4 text-lg md:text-xl lg:text-2xl font-semibold">
            What People Say
          </h2>
          <p className="text-black">In their own words.</p>
        </div>

        <ReferenceCarousel references={references} />
      </div>
    </section>
  );
}
