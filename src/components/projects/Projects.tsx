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
    <section id="work" className="section-py flex flex-col items-center">
      <div className="section-container section-gap">
        <div className="text-center">
          <h2 className="text-black text-lg md:text-xl lg:text-2xl font-semibold mb-4">
            Selected Work
          </h2>
          <p className="text-black">
            A selection of projects built across startups and product teams.
          </p>
        </div>

        {/* Category Filter */}
        <CategoryFilter
          categories={PROJECT_CATEGORIES}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Projects Grid */}
        <div className="overflow-y-auto max-h-150 md:max-h-175">
          <div
            key={activeCategory}
            className="grid grid-cols-1 lg:grid-cols-2 gap-4 animate-fadeIn"
          >
            {filteredProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>

        <div id="disclaimer-container" className="w-full flex items-center justify-center mt-lg">
          <span id="disclaimer" className="text-xs md:text-sm text-center text-black/60">
            Screenshots from the live product - all rights belong to the respective company;
            displayed here for portfolio purposes only.
          </span>
        </div>
      </div>
    </section>
  );
}
