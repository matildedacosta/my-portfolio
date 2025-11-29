'use client';

import { Code2, Layers, Bug, FileText } from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: <Code2 size={32} />,
      title: 'React Development',
      description:
        'Custom React applications built with modern best practices, TypeScript, and a focus on performance and maintainability.',
      features: [
        'Single Page Applications',
        'Component Libraries',
        'State Management',
        'API Integration',
      ],
    },
    {
      icon: <Layers size={32} />,
      title: 'Webflow & Framer Sites',
      description:
        'Beautiful, responsive websites using no-code tools for clients who need quick turnaround without sacrificing quality.',
      features: ['Landing Pages', 'Marketing Sites', 'Portfolio Sites', 'Custom Animations'],
    },
    {
      icon: <Bug size={32} />,
      title: 'Frontend Debugging & Refactoring',
      description:
        'Expert debugging services leveraging AI to quickly identify and fix issues in your frontend codebase.',
      features: ['Bug Identification', 'Performance Issues', 'Code Review', 'Optimisation'],
    },
    {
      icon: <FileText size={32} />,
      title: 'Documentation Services',
      description:
        'Comprehensive, readable documentation created in collaboration with AI tools to make your codebase accessible to everyone.',
      features: ['Technical Documentation', 'Storybook', 'Setup Guides', 'Best Practices'],
    },
  ];

  return (
    <section id="services" className="py-24 bg-linear-to-br from-ivory via-white to-soft-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4 text-lg md:text-xl lg:text-2xl font-semibold">
            Services I Offer
          </h2>
          <p className="text-gray-600">
            I use <span className="font-semibold">AI-powered tools</span> throughout my workflow to{' '}
            <span className="font-semibold">accelerate research</span>,{' '}
            <span className="font-semibold">improve quality</span>, and{' '}
            <span className="font-semibold">deliver highly polished results</span> — always{' '}
            <span className="font-semibold">under my full technical</span> and{' '}
            <span className="font-semibold">creative direction</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white p-8 rounded-3xl border border-gray-100 hover:border-dusty-rose hover:shadow-xl transition-all duration-300"
            >
              <div className="inline-flex p-3 bg-linear-to-br from-dusty-rose-light to-dusty-rose rounded-2xl text-deep-navy mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>

              <h3 className="text-gray-900 mb-3 font-semibold">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>

              <div className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center gap-2 text-gray-600">
                    <div className="w-1.5 h-1.5 bg-linear-to-r from-dusty-rose-light to-dusty-rose-dark rounded-full"></div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
