import { Quote } from 'lucide-react';
import { Carousel } from './Carousel';

export interface Reference {
  name: string;
  role: string;
  company: string;
  text: string;
}

interface ReferenceCarouselProps {
  references: Reference[];
  autoPlayInterval?: number;
}

export function ReferenceCarousel({ references, autoPlayInterval = 5000 }: ReferenceCarouselProps) {
  const renderTestimonial = (reference: Reference) => (
    <div className="mx-auto max-w-4xl px-4">
      <div
        className="p-12 rounded-3xl border"
        style={{
          background:
            'linear-gradient(to bottom right, var(--color-ivory), var(--color-soft-gray))',
          borderColor: 'rgb(229, 231, 235)',
        }}
      >
        <div className="mb-6 flex justify-center">
          <Quote size={40} style={{ color: 'var(--color-dusty-rose)' }} />
        </div>

        <p
          className="text-lg leading-relaxed mb-8 text-center"
          style={{
            color: 'rgb(75, 85, 99)',
            lineHeight: 'var(--line-height-relaxed)',
          }}
        >
          "{reference.text}"
        </p>

        <div
          className="flex items-center justify-center gap-4 pt-6 border-t"
          style={{ borderColor: 'rgb(229, 231, 235)' }}
        >
          <div className="text-center">
            <div style={{ color: 'var(--color-deep-navy)' }}>{reference.name}</div>
            <div style={{ color: 'var(--color-deep-navy)' }}>{reference.role}</div>
            <div style={{ color: 'rgb(107, 114, 128)' }}>{reference.company}</div>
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
