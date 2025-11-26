'use client';

import { Code2, Palette, Wrench, Sparkles, Zap, Users } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      icon: <Code2 size={28} />,
      title: 'Frontend Development',
      skills: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Next.js', 'Redux'],
    },
    {
      icon: <Palette size={28} />,
      title: 'Design Tools',
      skills: [
        'Webflow',
        'Framer',
        'Figma',
        'Responsive Design',
        'UI/UX Principles',
        'Accessibility',
      ],
    },
    {
      icon: <Sparkles size={28} />,
      title: 'AI-Assisted Development',
      skills: ['Claude for Debugging', 'AI Documentation', 'Code Review', 'Problem Solving'],
    },
    {
      icon: <Wrench size={28} />,
      title: 'Tools & Workflow',
      skills: ['Git', 'GitHub', 'VS Code', 'npm/yarn', 'Vite', 'Agile Methodologies'],
    },
    {
      icon: <Zap size={28} />,
      title: 'Web Performance',
      skills: ['Optimisation', 'Core Web Vitals', 'SEO Basics', 'Cross-browser Testing'],
    },
    {
      icon: <Users size={28} />,
      title: 'Soft Skills',
      skills: ['Client Communication', 'Team Collaboration', 'Documentation', 'Time Management'],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 text-2xl font-semibold mb-4">Skills & Technologies</h2>
          <p className="text-gray-600">
            A versatile toolkit built through hands-on experience at startups and continuous
            learning
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-linear-to-br from-ivory to-white p-6 rounded-2xl border border-gray-200 hover:border-dusty-rose hover:shadow-lg transition-all"
            >
              <div className="text-dusty-rose mb-4">{category.icon}</div>
              <h3 className="text-gray-900 mb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 bg-white text-gray-700 rounded-full border border-gray-200"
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
