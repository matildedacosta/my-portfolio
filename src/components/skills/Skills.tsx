'use client';

import { Code2, Palette, Wrench, Sparkles, Zap, Users } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      icon: <Code2 size={28} />,
      title: 'Frontend Development',
      skills: [
        'React',
        'Next.js',
        'Vite',
        'TypeScript',
        'JavaScript',
        'State Management',
        'Form validation',
        'HTML/CSS',
        'Data visualisation',
      ],
    },
    {
      icon: <Palette size={28} />,
      title: 'Web Design Tools',
      skills: [
        'Webflow',
        'Framer',
        'Figma',
        'Prototyping / UI Layouts',
        'Component Libraries',
        'Design System Implementation',
      ],
    },
    {
      icon: <Sparkles size={28} />,
      title: 'UI Development & Styling',
      skills: ['Chakra UI', 'TailwindCSS', 'Responsive Design', 'Design-to-Code Implementation'],
    },
    {
      icon: <Wrench size={28} />,
      title: 'Tools & Workflow',
      skills: [
        'Git / Github / Gitlab',
        'Storybook',
        'npm / yarn',
        'Agile Methodologies',
        'AI-Assisted Development',
        'Jira',
        'Notion',
      ],
    },
    {
      icon: <Zap size={28} />,
      title: 'Testing, Quality & Architecture',
      skills: ['Jest', 'Playwright', 'Frontend Architecture', 'Unit Testing', 'Error Monitoring'],
    },
    {
      icon: <Users size={28} />,
      title: 'Soft Skills',
      skills: [
        'Clear Communication',
        'Documentation',
        'Collaboration',
        'Time Management',
        'Diligence',
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-black text-lg md:text-xl lg:text-2xl font-semibold mb-4">
            Skills & Technologies
          </h2>
          <p className="text-black">
            A <span className="font-semibold">versatile</span> and{' '}
            <span className="font-semibold">modern frontend toolkit</span> shaped by hands-on work
            in <span className="font-semibold">fast-moving startups</span> and{' '}
            <span className="font-semibold">continuous skill growth</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-linear-to-br from-background to-off-white p-6 rounded-2xl border border-surface hover:border-primary hover:shadow-lg transition-all"
            >
              <div className="text-secondary mb-4">{category.icon}</div>
              <h3 className="text-black mb-4 font-semibold">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 bg-off-white text-black rounded-full border border-surface"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
