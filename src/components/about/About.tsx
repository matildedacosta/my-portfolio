'use client';

import { Briefcase, HeartHandshake, Search } from 'lucide-react';
import { ImageWithFallback } from '../Image/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-gray-900 mb-2 text-lg md:text-xl lg:text-2xl font-semibold">
            About Me
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-gray-600 text-sm md:text-md lg:text-lg">
                I'm a Frontend React Developer with 3+ years of experience working at innovative
                startups and tech companies. I've helped build and improve products across different
                stages -{' '}
                <span className="font-semibold">
                  from turning early ideas into working interfaces to enhancing and refining
                  established platforms
                </span>
                .
              </p>
              <p className="text-gray-600 text-sm md:text-md lg:text-lg">
                Now, I'm embarking on my freelance journey to{' '}
                <span className="font-semibold">
                  help businesses and entrepreneurs bring their digital visions to life
                </span>
                . I specialise in React development, and I also work with Webflow and Framer,
                enabling clients to launch polished, modern sites quickly using efficient no-code
                and low-code tools.
              </p>
              <p className="text-gray-600 text-sm md:text-md lg:text-lg">
                <span className="font-semibold">What sets me apart?</span> Clear communication and
                thoughtful documentation. I make sure every project I work on is accompanied by
                explanations, context, and structure tailored to the people who need to understand
                it - whether they're developers, designers, or founders.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-4 pt-4">
              <div className="flex items-start gap-4 p-4 bg-linear-to-br from-ivory to-dusty-rose-light rounded-2xl">
                <div className="text-warm-gold-dark mt-1">
                  <Briefcase size={24} />
                </div>
                <div>
                  <div className="text-gray-900 mb-1 font-medium">Work Experience</div>
                  <div className="text-gray-600 font-light">
                    3+ years at startups & tech companies
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-linear-to-br from-ivory to-dusty-rose-light  rounded-2xl">
                <div className="text-dusty-rose-dark mt-1">
                  <HeartHandshake size={24} />
                </div>
                <div>
                  <div className="text-gray-900 mb-1 font-medium">Product-Oriented Thinking</div>
                  <div className="text-gray-600 font-light">
                    Understanding the “why” behind features, not just the “how”
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-linear-to-br from-ivory to-dusty-rose-light rounded-2xl">
                <div className="text-deep-navy-light mt-1">
                  <Search size={24} />
                </div>
                <div>
                  <div className="text-gray-900 mb-1 font-medium">Detail-Oriented</div>
                  <div className="text-gray-600 font-light">
                    Caring about polish, edge cases & the final experience
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-full w-full">
            <div className="absolute inset-0 bg-linear-to-br from-dusty-rose-light to-dusty-rose rounded-3xl transform rotate-3"></div>
            <div className="relative h-full w-full aspect-square rounded-3xl overflow-hidden bg-gray-200">
              <ImageWithFallback
                src="/matilde-da-costa.jpeg"
                alt="portrait-image"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
