'use client';

import { useEffect, useState } from 'react';
import { ImageWithFallback } from '../Image/ImageWithFallback';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '@/utils/projects';

export function Projects() {
  const [currentPage, setCurrentPage] = useState(0);
  const [projectsPerPage, setProjectsPerPage] = useState(3);

  // Responsive projects per page
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        // Mobile: 1 project
        setProjectsPerPage(1);
      } else if (width < 1024) {
        // Tablet: 2 projects
        setProjectsPerPage(2);
      } else {
        // Desktop: 3 projects
        setProjectsPerPage(3);
      }
    };

    // Initial check
    handleResize();

    // Listen to resize events
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Reset to first page when projectsPerPage changes
  useEffect(() => {
    setCurrentPage(0);
  }, [projectsPerPage]);

  const totalPages = Math.ceil(projects.length / projectsPerPage);
  const startIndex = currentPage * projectsPerPage;
  const currentProjects = projects.slice(startIndex, startIndex + projectsPerPage);

  const goToNextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const goToPrevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  return (
    <section id="work" className="py-24 bg-linear-to-br from-soft-gray to-ivory">
      <div id="projects-container" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 text-2xl font-semibold mb-4">Projects</h2>
          <p className="text-gray-600">
            What I developed or contributed to from my time at startups and early freelance work
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentProjects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-dusty-rose hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-video bg-gray-200 overflow-hidden relative">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-gray-700 rounded-full">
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
                      className="px-3 py-1 bg-linear-to-r from-ivory to-dusty-rose-light text-deep-navy rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-4 mt-xl">
            <button
              onClick={goToPrevPage}
              className="p-3 bg-white border border-gray-200 rounded-full hover:border-dusty-rose hover:bg-ivory transition-all"
              aria-label="Previous page"
            >
              <ChevronLeft size={20} className="text-gray-700" />
            </button>

            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    i === currentPage
                      ? 'bg-linear-to-r from-dusty-rose to-dusty-rose-dark w-8'
                      : 'bg-gray-300 hover:bg-dusty-rose'
                  }`}
                  aria-label={`Go to page ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={goToNextPage}
              className="p-3 bg-white border border-gray-200 rounded-full hover:border-dusty-rose hover:bg-ivory transition-all"
              aria-label="Next page"
            >
              <ChevronRight size={20} className="text-gray-700" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
