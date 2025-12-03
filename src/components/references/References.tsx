'use client';
import { references } from '@/utils/data/references';
import { ReferenceCarousel } from '../carousel/ReferencesCarousel';

export function References() {
  return (
    <section id="references" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4 text-lg md:text-xl lg:text-2xl font-semibold">
            References
          </h2>
          <p className="text-gray-600">A few words from the people I’ve worked with</p>
        </div>

        <ReferenceCarousel references={references} />
      </div>
    </section>
  );
}
