'use client';

import { Briefcase, GraduationCap, Heart } from 'lucide-react';
import { ImageWithFallback } from '../Image/ImageWithFallback';

export function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-gray-900 mb-2 text-xl font-semibold">About Me</h2>
          <p className="text-gray-600 ">
            A developer who loves creating delightful user experiences with clean, maintainable code
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <p className="text-gray-600">
                I'm a Frontend React Developer with 3+ years of experience working at innovative
                startups and tech companies. I've contributed to building products that users love,
                from early-stage MVPs to scaling existing platforms.
              </p>
              <p className="text-gray-600">
                Now, I'm embarking on my freelance journey to help businesses and entrepreneurs
                bring their digital visions to life. I specialise in React development, but I'm also
                skilled in Webflow and Framer for clients who need quick, beautiful sites without
                custom code.
              </p>
              <p className="text-gray-600">
                What sets me apart? I leverage AI tools like Claude to provide exceptional debugging
                services and create comprehensive documentation that makes your codebase accessible
                to your entire team.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-4">
              <div className="flex items-start gap-4 p-4 bg-linear-to-br from-ivory to-dusty-rose-light rounded-2xl">
                <div className="text-warm-gold-dark mt-1">
                  <Briefcase size={24} />
                </div>
                <div>
                  <div className="text-gray-900 mb-1">Work Experience</div>
                  <div className="text-gray-600">3+ years at startups & tech companies</div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-linear-to-br from-ivory to-dusty-rose-light  rounded-2xl">
                <div className="text-deep-navy mt-1">
                  <GraduationCap size={24} />
                </div>
                <div>
                  <div className="text-gray-900 mb-1">Continuous Learner</div>
                  <div className="text-gray-600">
                    Always exploring new technologies & best practices
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-linear-to-br from-ivory to-dusty-rose-light rounded-2xl">
                <div className="text-dusty-rose mt-1">
                  <Heart size={24} />
                </div>
                <div>
                  <div className="text-gray-900 mb-1">Passionate About</div>
                  <div className="text-gray-600">Clean code, user experience & collaboration</div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 bg-linear-to-br from-dusty-rose-light to-dusty-rose rounded-3xl transform rotate-3"></div>
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gray-200">
              <ImageWithFallback
                src="/stock-image.jpg"
                alt="computer-image"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
