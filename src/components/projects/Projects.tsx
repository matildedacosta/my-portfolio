'use client';

import { ImageWithFallback } from '../Image/ImageWithFallback';

export function Projects() {
  const projects = [
    {
      title: 'E-commerce Dashboard',
      company: 'Tech Startup',
      description:
        'Led frontend development for an admin dashboard managing 10K+ products. Built with React, TypeScript, and integrated real-time analytics.',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzYzOTE3MTA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      tech: ['React', 'TypeScript', 'Recharts', 'Redux'],
      type: 'Company Project',
    },
    {
      title: 'Modern SaaS Landing Page',
      company: 'Freelance',
      description:
        'Designed and built a high-converting landing page in Webflow with custom animations and fully responsive design.',
      image:
        'https://images.unsplash.com/photo-1669062897193-f8a4215c2033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBkZXNpZ258ZW58MXx8fHwxNzYzODMzNjY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      tech: ['Webflow', 'Custom Animations', 'Responsive'],
      type: 'Freelance Work',
    },
    {
      title: 'Social Media Platform',
      company: 'Startup',
      description:
        'Developed key features for a social platform including real-time messaging, notifications, and content feed with infinite scroll.',
      image:
        'https://images.unsplash.com/photo-1611643704520-1631342983e4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwd2Vic2l0ZXxlbnwxfHx8fDE3NjM4NDU5Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      tech: ['React', 'Next.js', 'WebSockets', 'Tailwind'],
      type: 'Company Project',
    },
  ];

  return (
    <section id="work" className="py-24 bg-linear-to-br from-soft-gray to-ivory">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">Selected Work</h2>
          <p className="text-gray-600">
            Projects from my time at startups and early freelance work
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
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
      </div>
    </section>
  );
}
