'use client';

import { useState, useMemo } from 'react';
import { projects, PROJECT_CATEGORIES } from '@/utils/data/projects';
import { CategoryFilter } from './CategoryFilter';
import { ProjectCard } from './ProjectCard';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState('All Projects');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All Projects') {
      return projects;
    }
    return projects.filter((project) => project.categories.includes(activeCategory));
  }, [activeCategory]);

  return (
    <section id="work" className="py-24  bg-linear-to-br from-soft-gray to-ivory">
      <div className="flex flex-col items-center px-4 sm:px-6 lg:px-36">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 text-lg md:text-xl lg:text-2xl font-semibold mb-4">
            Projects
          </h2>
          <p className="text-gray-600">
            A selection of <span className="font-semibold">real-world projects</span> built across
            my work experience, showcasing my experience with{' '}
            <span className="font-semibold">modern frontend development</span> and{' '}
            <span className="font-semibold">UI design</span>
          </p>
        </div>

        {/* Mobile/Tablet: Top Horizontal Categories */}
        <div className="lg:hidden mb-8 max-w-full">
          <CategoryFilter
            categories={PROJECT_CATEGORIES}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>

        {/* Desktop: Sidebar + Content Layout */}
        <div className="flex gap-8">
          {/* Desktop: Left Sidebar Categories */}
          <aside className="hidden lg:block w-64 shrink-0">
            <CategoryFilter
              categories={PROJECT_CATEGORIES}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </aside>

          {/* Projects Grid - Scrollable Container */}
          <div className="flex-1 overflow-y-auto max-h-[600px] md:max-h-[700px] lg:max-h-[700px] pr-2">
            <div key={activeCategory} className="space-y-4 animate-fadeIn mx-auto">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </div>

        <div id="disclaimer-container" className="w-full flex items-center justify-center mt-lg">
          <span id="disclaimer" className="text-xs md:text-sm text-center text-gray-400">
            Screenshots from the live product - all rights belong to the respective company;
            displayed here for portfolio purposes only.
          </span>
        </div>
      </div>
    </section>
  );
}
