'use client';
import { ChevronLeft, ChevronRight } from 'lucide-react';
// ============================================================================
// GENERIC CAROUSEL COMPONENT
// ============================================================================
// This handles all carousel logic and UI, accepting any content via render prop

import React, { useEffect, useState } from 'react';

interface CarouselProps<T> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  autoPlayInterval?: number;
  showArrows?: boolean;
  showDots?: boolean;
  className?: string;
}

export function Carousel<T>({
  items,
  renderItem,
  autoPlayInterval = 5000,
  showArrows = true,
  showDots = true,
  className = '',
}: CarouselProps<T>) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % items.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Auto-rotation effect
  useEffect(() => {
    if (!isAutoPlaying || !autoPlayInterval) return;

    const interval = setInterval(() => {
      goToNext();
    }, autoPlayInterval);

    return () => clearInterval(interval);
  }, [currentIndex, isAutoPlaying, autoPlayInterval]);

  // Pause auto-play on hover
  const handleMouseEnter = () => setIsAutoPlaying(false);
  const handleMouseLeave = () => setIsAutoPlaying(true);

  return (
    <div
      className={`relative ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Carousel Container */}
      <div className="relative overflow-hidden">
        <div className="flex transition-transform duration-700 ease-in-out">
          {items.map((item, index) => {
            const isActive = index === currentIndex;
            const isPrev = index === (currentIndex - 1 + items.length) % items.length;
            const isNext = index === (currentIndex + 1) % items.length;

            return (
              <div
                key={index}
                className={`shrink-0 w-full transition-all duration-700 ${
                  isActive
                    ? 'opacity-100 scale-100'
                    : isPrev || isNext
                    ? 'opacity-30 scale-95 blur-sm'
                    : 'opacity-0 scale-90 blur-md'
                }`}
                style={{
                  transform: `translateX(-${currentIndex * 100}%)`,
                }}
              >
                {renderItem(item, index)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Navigation Arrows */}
      {showArrows && items.length > 1 && (
        <>
          <button
            onClick={goToPrev}
            className="hidden sm:block cursor-pointer absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 sm:-translate-x-3 md:-translate-x-4 p-2 sm:p-2.5 md:p-3 bg-off-white border-2 rounded-full transition-all shadow-lg z-10 opacity-40 hover:opacity-100"
            style={{
              borderColor: 'var(--color-primary)',
              backgroundColor: 'var(--color-off-white)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-background)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-off-white)')}
            aria-label="Previous item"
          >
            <ChevronLeft
              className="w-5 h-5 md:w-7 md:h-7"
              style={{ color: 'var(--color-primary)' }}
            />
          </button>

          <button
            onClick={goToNext}
            className="hidden sm:block cursor-pointer absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 sm:translate-x-3 md:translate-x-4 p-2 sm:p-2.5 md:p-3 bg-off-white border-2 rounded-full transition-all shadow-lg z-10 opacity-40 hover:opacity-100"
            style={{
              borderColor: 'var(--color-primary)',
              backgroundColor: 'var(--color-off-white)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-background)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-off-white)')}
            aria-label="Next item"
          >
            <ChevronRight
              className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7"
              style={{ color: 'var(--color-primary)' }}
            />
          </button>
        </>
      )}

      {/* Dots Navigation */}
      {showDots && items.length > 1 && (
        <div className="flex justify-center gap-2 mt-8">
          {items.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`rounded-full transition-all ${index === currentIndex ? 'w-8' : 'w-2.5'}`}
              style={{
                height: '10px',
                background:
                  index === currentIndex
                    ? 'linear-gradient(to right, var(--color-primary), var(--color-primary))'
                    : 'var(--color-surface)',
              }}
              onMouseEnter={(e) => {
                if (index !== currentIndex) {
                  e.currentTarget.style.background = 'var(--color-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (index !== currentIndex) {
                  e.currentTarget.style.background = 'var(--color-surface)';
                }
              }}
              aria-label={`Go to item ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
