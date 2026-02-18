'use client';

import { ImageWithFallback } from '../Image/ImageWithFallback';
import { Project } from '@/utils/data/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div className="group max-w-[800px] bg-off-white rounded-2xl overflow-hidden border border-surface hover:border-secondary hover:shadow-lg transition-all duration-300 ">
      <div className="aspect-video bg-surface overflow-hidden relative">
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2 flex flex-wrap gap-1">
          {project.categories.map((category, idx) => (
            <span
              key={idx}
              className="px-2 py-0.5 bg-off-white/90 backdrop-blur-sm text-black rounded-full text-xs font-medium"
            >
              {category}
            </span>
          ))}
        </div>
      </div>

      <div id="project-information-container" className="p-4 flex flex-col justify-between">
        <div id="project-text-info">
          <div className="text-primary text-sm mb-1 font-semibold hover:underline cursor-pointer">
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              {project.company}
            </a>
          </div>
          <h3 className="text-black text-base mb-2 font-medium">{project.title}</h3>
          <p className="text-black text-sm mb-3 line-clamp-3">{project.description}</p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((tech, techIndex) => (
            <span
              key={techIndex}
              className="px-2 py-0.5 bg-linear-to-r from-background to-secondary text-black rounded-full text-xs font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
