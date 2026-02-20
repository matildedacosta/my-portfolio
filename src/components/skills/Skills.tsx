'use client';

import { Code2, Palette, Wrench, Sparkles, Zap, Users, Layout, ShieldCheck } from 'lucide-react';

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
        'HTML/CSS',
        'Data visualisation',
      ],
    },
    {
      icon: <Palette size={28} />,
      title: 'Design & Prototyping',
      skills: [
        'Framer',
        'Figma',
        'Prototyping',
        'UI Layouts',
        'Component Libraries',
        'Design System Implementation',
      ],
    },
    {
      icon: <Layout size={28} />,
      title: 'UI Development & Styling',
      skills: ['Chakra UI', 'TailwindCSS', 'CSS Architecture', 'Design-to-Code Implementation'],
    },
    {
      icon: <Wrench size={28} />,
      title: 'Tools & Workflow',
      skills: ['Git', 'Storybook', 'npm / yarn', 'Agile Methodologies', 'Jira', 'Notion'],
    },
    {
      icon: <ShieldCheck size={28} />,
      title: 'Testing, Quality & Architecture',
      skills: [
        'Jest',
        'Playwright',
        'Frontend Architecture',
        'Unit Testing',
        'Error Monitoring',
        'Code Review',
      ],
    },
    {
      icon: <Users size={28} />,
      title: 'Collaboration & Process',
      skills: [
        'Cross-functional Collaboration',
        'Product Thinking',
        'Stakeholder Communication',
        'Technical Documentation',
        'Async Communication',
      ],
    },
  ];

  return (
    <section id="skills" className="section-py bg-off-white flex flex-col items-center">
      <div className="section-container section-gap">
        <div className="text-center">
          <h2 className="text-black text-lg md:text-xl lg:text-2xl font-semibold mb-4">
            Skills & Technologies
          </h2>
          <p className="text-black">A breakdown of what I work with and how I work.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-background p-6 rounded-2xl border border-off-white hover:shadow-lg transition-all"
            >
              <div className="text-primary mb-4">{category.icon}</div>
              <h3 className="text-black mb-4 font-semibold">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 bg-surface border border-off-white text-black rounded-full"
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
