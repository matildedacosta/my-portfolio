'use client';

import { useEffect, useState } from 'react';
import { ImageWithFallback } from '../Image/ImageWithFallback';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '@/utils/projects';

export function Projects() {
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(true);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;

    // Show left fade if scrolled right
    setShowLeftFade(scrollLeft > 10);

    // Show right fade if not at the end
    setShowRightFade(scrollLeft < maxScroll - 10);
  };

  return (
    <section id="work" className="py-24 bg-linear-to-br from-soft-gray to-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 text-3xl font-semibold mb-4">Projects</h2>
          <p className="text-gray-600 text-lg">
            What I developed or contributed to from my time at startups and early freelance work
          </p>
        </div>

        {/* Horizontal Scroll Container with Fade Edges */}
        <div className="relative">
          {/* Left Fade Overlay */}
          <div
            className={`absolute left-0 top-0 bottom-0 w-24 bg-linear-to-r from-gray-50 to-transparent z-10 pointer-events-none transition-opacity duration-300 ${
              showLeftFade ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Right Fade Overlay */}
          <div
            className={`absolute right-0 top-0 bottom-0 w-24 bg-linear-to-l from-gray-50 to-transparent z-10 pointer-events-none transition-opacity duration-300 ${
              showRightFade ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Scrollable Projects Container */}
          <div
            onScroll={handleScroll}
            className="flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth pb-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {projects.map((project, index) => (
              <div
                key={index}
                className="flex shrink-0 w-[calc(100%-2rem)] sm:w-[400px] snap-start"
              >
                <div className="group bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-dusty-rose-light hover:shadow-xl transition-all duration-300 h-full">
                  <div className="aspect-video bg-soft-gray overflow-hidden relative">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-700 rounded-full text-sm font-medium">
                        {project.type}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="text-dusty-rose mb-2">{project.company}</div>
                    <h3 className="text-gray-900 mb-3">{project.title}</h3>
                    <p className="text-gray-600 mb-4">{project.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {project.tech.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-linear-to-r from-ivory to-dusty-rose-light text-deep-navy rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Hint */}
        <div className="text-center mt-8">
          <p className="text-gray-400 text-xs font-light">← Scroll to explore more projects →</p>
        </div>
      </div>
    </section>
  );
}
