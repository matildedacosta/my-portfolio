import { Quote } from 'lucide-react';
import { Carousel } from './Carousel';
import { Reference } from '@/utils/data/references';

interface ReferenceCarouselProps {
  references: Reference[];
  autoPlayInterval?: number;
}

export function ReferenceCarousel({ references, autoPlayInterval = 5000 }: ReferenceCarouselProps) {
  const renderTestimonial = (reference: Reference) => (
    <div className="mx-auto max-w-5xl px-4">
      <div
        className="h-[450px] p-6 sm:p-8 md:p-10 lg:p-12 rounded-3xl border flex flex-col"
        style={{
          background:
            'linear-gradient(to bottom right, var(--color-background), var(--color-surface))',
          borderColor: 'var(--color-surface)',
        }}
      >
        {/* Quote Icon */}
        <div className="mb-4 sm:mb-5 md:mb-6 flex justify-center shrink-0">
          <Quote
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10"
            style={{ color: 'var(--color-primary)' }}
          />
        </div>

        {/* Scrollable Quote Container */}
        <div className="flex-1 overflow-hidden relative mb-4 sm:mb-5 md:mb-8">
          <p
            className="text-sm sm:text-base md:text-lg leading-relaxed text-center overflow-y-auto scrollbar-hide h-full pb-4"
            style={{
              color: 'var(--color-black)',
              lineHeight: 'var(--line-height-relaxed)',
            }}
          >
            "{reference.text}"
          </p>
          {/* Fade Gradient (matching Projects pattern) */}
          <div className="absolute bottom-0 left-0 right-0 h-8 bg-linear-to-t from-background to-transparent pointer-events-none" />
        </div>

        {/* Author Section */}
        <div
          className="flex items-center justify-center gap-4 pt-4 sm:pt-5 md:pt-6 border-t shrink-0"
          style={{ borderColor: 'var(--color-surface)' }}
        >
          <div className="text-center">
            <div
              className="text-xs sm:text-sm md:text-base font-medium"
              style={{ color: 'var(--color-black)' }}
            >
              {reference.name}
            </div>
            <div className="text-xs sm:text-sm" style={{ color: 'var(--color-black)' }}>
              {reference.role}
            </div>
            <div className="text-xs" style={{ color: 'var(--color-black)' }}>
              {reference.company}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Carousel
      items={references}
      renderItem={renderTestimonial}
      autoPlayInterval={autoPlayInterval}
      showArrows={true}
      showDots={true}
      className="mx-auto"
    />
  );
}
