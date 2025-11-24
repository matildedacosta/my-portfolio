'use client';

import { Quote } from 'lucide-react';

export function References() {
  const testimonials = [
    {
      name: 'Emily Rodriguez',
      role: 'Engineering Manager',
      company: 'TechStart Inc.',
      text: 'Sarah was instrumental in rebuilding our dashboard from the ground up. Her attention to detail and ability to translate complex requirements into clean, maintainable code made her an invaluable team member. She consistently delivered high-quality work on time.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    },
    {
      name: 'James Chen',
      role: 'Senior Frontend Developer',
      company: 'InnovateLab',
      text: "Working alongside Sarah was a pleasure. She has a great eye for user experience and always thinks about edge cases. Her collaborative approach and willingness to help teammates made our entire team stronger. I'd work with her again in a heartbeat.",
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    },
    {
      name: 'Priya Sharma',
      role: 'Product Lead',
      company: 'Growth Ventures',
      text: "Sarah's ability to bridge the gap between design and development is exceptional. She doesn't just implement features—she improves them. Her suggestions often led to better user experiences, and she was always proactive in identifying potential issues before they became problems.",
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
    },
    {
      name: 'Michael Thompson',
      role: 'CTO',
      company: 'StartupHub',
      text: "Sarah joined us during a critical phase and quickly became a go-to developer for complex frontend challenges. Her documentation was always thorough, making it easy for the rest of the team to understand her work. She's the kind of developer every startup needs.",
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    },
    {
      name: 'Lisa Anderson',
      role: 'Senior Developer',
      company: 'CodeCraft',
      text: 'Sarah has an impressive ability to learn new technologies quickly and apply them effectively. She introduced several best practices to our codebase that improved our development workflow. Her positive attitude and strong work ethic made her a joy to work with.',
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa',
    },
    {
      name: 'David Kim',
      role: 'Head of Engineering',
      company: 'TechForward',
      text: "What sets Sarah apart is her commitment to quality and continuous improvement. She's not just focused on shipping features—she cares about building the right solution. Her code reviews were always thoughtful and constructive, making our entire codebase better.",
      image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    },
  ];

  return (
    <section id="references" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4">References</h2>
          <p className="text-gray-600">
            What colleagues and leaders have said about working with me
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-linear-to-br from-ivory to-soft-gray p-8 rounded-3xl border border-gray-200 hover:border-dusty-rose hover:shadow-lg transition-all duration-300"
            >
              <div className="mb-6">
                <Quote size={32} className="text-dusty-rose" />
              </div>

              <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.text}"</p>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full bg-linear-to-br from-dusty-rose to-dusty-rose-dark p-0.5"
                />
                <div>
                  <div className="text-gray-900">{testimonial.name}</div>
                  <div className="text-deep-navy">{testimonial.role}</div>
                  <div className="text-gray-500">{testimonial.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
