'use client';

import { ExternalLink } from 'lucide-react';
import { ImageWithFallback } from '../Image/ImageWithFallback';
import { Project } from '@/utils/data/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group bg-off-white rounded-2xl overflow-hidden border border-surface hover:border-secondary hover:shadow-lg transition-all duration-300">
      <div className="aspect-video bg-surface overflow-hidden relative">
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          width={1200}
          height={750}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 flex flex-wrap gap-1">
          {project.categories.map((category, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 bg-background backdrop-blur-sm text-black rounded-full text-xs font-medium"
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      <div id="project-information-container" className="p-4 flex flex-col justify-between">
        <div id="project-text-info">
          <div className="flex items-center gap-1 mb-1">
            <span className="text-primary text-sm font-semibold">{project.company}</span>
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" title="Visit website">
                <ExternalLink className="w-2 h-2 sm:w-3 sm:h-3  text-primary hover:opacity-70 transition-opacity" />
              </a>
            )}
          </div>
          <h3 className="text-black text-base mb-2 font-medium">{project.title}</h3>
          <p className="text-black text-sm mb-3 line-clamp-3">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="px-2 py-0.5 bg-surface text-black rounded-full text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
