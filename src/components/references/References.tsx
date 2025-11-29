'use client';
import { Reference, ReferenceCarousel } from '../carousel/ReferencesCarousel';

export function References() {
  const references: Reference[] = [
    {
      name: 'Emily Rodriguez',
      role: 'Engineering Manager',
      company: 'TechStart Inc.',
      text: 'Sarah was instrumental in rebuilding our dashboard from the ground up. Her attention to detail and ability to translate complex requirements into clean, maintainable code made her an invaluable team member. She consistently delivered high-quality work on time.',
    },
    {
      name: 'James Chen',
      role: 'Senior Frontend Developer',
      company: 'InnovateLab',
      text: "Working alongside Sarah was a pleasure. She has a great eye for user experience and always thinks about edge cases. Her collaborative approach and willingness to help teammates made our entire team stronger. I'd work with her again in a heartbeat.",
    },
    {
      name: 'Priya Sharma',
      role: 'Product Lead',
      company: 'Growth Ventures',
      text: "Sarah's ability to bridge the gap between design and development is exceptional. She doesn't just implement features—she improves them. Her suggestions often led to better user experiences, and she was always proactive in identifying potential issues before they became problems.",
    },
    {
      name: 'Michael Thompson',
      role: 'CTO',
      company: 'StartupHub',
      text: "Sarah joined us during a critical phase and quickly became a go-to developer for complex frontend challenges. Her documentation was always thorough, making it easy for the rest of the team to understand her work. She's the kind of developer every startup needs.",
    },
    {
      name: 'Lisa Anderson',
      role: 'Senior Developer',
      company: 'CodeCraft',
      text: 'Sarah has an impressive ability to learn new technologies quickly and apply them effectively. She introduced several best practices to our codebase that improved our development workflow. Her positive attitude and strong work ethic made her a joy to work with.',
    },
    {
      name: 'David Kim',
      role: 'Head of Engineering',
      company: 'TechForward',
      text: "What sets Sarah apart is her commitment to quality and continuous improvement. She's not just focused on shipping features—she cares about building the right solution. Her code reviews were always thoughtful and constructive, making our entire codebase better.",
    },
  ];

  return (
    <section id="references" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-4 text-lg md:text-xl lg:text-2xl font-semibold">
            References
          </h2>
          <p className="text-gray-600">A few words from the people I’ve worked with</p>
        </div>

        <ReferenceCarousel references={references} />
      </div>
    </section>
  );
}
