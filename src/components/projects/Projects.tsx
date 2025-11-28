'use client';

import { useState, useRef } from 'react';
import { ImageWithFallback } from '../Image/ImageWithFallback';
import { projects } from '@/utils/projects';

export function Projects() {
  const [showLeftFade, setShowLeftFade] = useState(false);
  const [showRightFade, setShowRightFade] = useState(true);

  // Drag-to-scroll state
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const maxScroll = container.scrollWidth - container.clientWidth;

    // Show left fade if scrolled right
    setShowLeftFade(scrollLeft > 10);

    // Show right fade if not at the end
    setShowRightFade(scrollLeft < maxScroll - 10);
  };

  // Drag-to-scroll handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
    scrollRef.current.style.cursor = 'grabbing';
    scrollRef.current.style.userSelect = 'none';
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (scrollRef.current) {
      scrollRef.current.style.cursor = 'grab';
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Multiply for faster scroll
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <section id="work" className="py-24 bg-linear-to-br from-soft-gray to-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 text-2xl font-semibold mb-4">Projects</h2>
          <p className="text-gray-600">
            A selection of <span className="font-semibold">real-world projects</span> built across
            my work experience, showcasing my experience with{' '}
            <span className="font-semibold">modern frontend development</span> and{' '}
            <span className="font-semibold">UI design</span>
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
            ref={scrollRef}
            onScroll={handleScroll}
            onMouseDown={handleMouseDown}
            onMouseLeave={handleMouseLeave}
            onMouseUp={handleMouseUp}
            onMouseMove={handleMouseMove}
            className="flex gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory scroll-smooth pb-4"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch',
              cursor: 'grab',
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
      </div>
    </section>
  );
}
