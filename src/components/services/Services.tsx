'use client';

import { type ReactNode } from 'react';
import { Code2, Layers, Bug, FileText, Globe, Users, ScanSearch } from 'lucide-react';

type Service = {
  icon: ReactNode;
  title: string;
  description: string[];
  pricingModel: string;
  featured: boolean;
};

export function Services() {
  const services: Service[] = [
    {
      icon: <Layers size={32} />,
      title: 'Frontend Project Lead',
      description: [
        "Need someone to take ownership of a frontend project from start to finish? I'll handle the architecture, lead the build in React or Next.js, and make sure what gets shipped is solid, scalable and well-documented.",
        'This goes beyond writing code — I bridge the gap between product decisions and technical execution so nothing gets lost in translation.',
      ],
      pricingModel: 'Hourly or fixed price — defined through a scoping conversation.',
      featured: true,
    },
    {
      icon: <Globe size={32} />,
      title: 'Landing Pages & Marketing Sites',
      description: [
        'A well-built landing page can make or break a first impression. I build fast, polished sites in React, Next.js or Framer that are easy to maintain and built to convert.',
        "If you have brand guidelines or design references, I can handle the design too — though I'll always be upfront about what falls within my remit as a developer, not a designer.",
      ],
      pricingModel: 'Fixed price — defined through a scoping conversation.',
      featured: true,
    },
    {
      icon: <Users size={32} />,
      title: 'Embedded Frontend Developer',
      description: [
        'For teams that need a reliable frontend hand — someone who understands the product, communicates with everyone from designers to backend developers, and gets things done without needing to be micromanaged.',
        "I work closely with your team on a flexible basis, bringing the same care and product mindset I'd bring if I were in-house. From debugging and refactoring to building out new features, I'm in it with you.",
      ],
      pricingModel: 'Hourly — engagement length and availability discussed upfront.',
      featured: false,
    },
    {
      icon: <ScanSearch size={32} />,
      title: 'Frontend Audit & Action Plan',
      description: [
        "Not sure why your frontend feels slow, fragile, or hard to maintain? I'll go through your codebase, identify what's holding it back, and deliver a clear, prioritised action plan so you know exactly what needs fixing and why.",
        "You get a documented report you can act on — whether that's with me or your own team.",
      ],
      pricingModel: 'Hourly — scope and estimated time discussed upfront.',
      featured: false,
    },
  ];

  return (
    <section
      id="services"
      className="section-py bg-linear-to-br from-background via-off-white to-surface flex flex-col items-center"
    >
      <div className="section-container section-gap">
        <div className="text-center">
          <h2 className="text-black mb-4 text-lg md:text-xl lg:text-2xl font-semibold">
            Work With Me
          </h2>
          <p className="text-black font-medium">
            Every engagement is different. Here's how I typically work with founders and teams.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 3xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group flex flex-col bg-surface p-8 rounded-3xl  border border-secondary hover:border-primary hover:shadow-xl transition-all duration-300`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="inline-flex p-3 bg-primary rounded-2xl text-surface group-hover:scale-110 transition-transform shrink-0">
                  {service.icon}
                </div>
                <h3 className={`${service.featured ? 'text-black' : 'text-black'} font-semibold`}>
                  {service.title}
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                {service.description.map((para, i) => (
                  <p key={i} className={`${service.featured ? 'text-black' : 'text-black'}`}>
                    {para}
                  </p>
                ))}
              </div>

              <p
                className={`${
                  service.featured ? 'text-black/60' : 'text-black/60'
                } mt-auto text-sm italic font-light `}
              >
                {service.pricingModel}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
