'use client';
import { Github, Linkedin, Mail } from 'lucide-react';
import TypewriterText from '../text/TypewriterText';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-linear-to-br from-ivory via-soft-gray to-dusty-rose-light pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-gray-900 mx-auto text-xl md:text-2xl lg:text-5xl font-semibold min-h-[1.125em]">
              Hi, my name is{' '}
              <span className="text-dusty-rose-dark inline-block min-w-0">
                <TypewriterText text="Matilde da Costa" loop={true} styles="font-fraunces" />
              </span>
            </h1>

            <section id="hero-description" className="text-gray-600 text-sm md:text-md lg:text-xl">
              <p>
                <span className="font-semibold">Frontend React Developer</span> with{' '}
                <span className="font-semibold">3+ years</span> of experience{' '}
                <span className="font-semibold">building products</span> at startups and tech
                companies.
              </p>
              <p>
                Now offering{' '}
                <span className="font-semibold text-dusty-rose-dark">freelance services</span> to
                bring your digital vision to life.
              </p>
            </section>
          </div>

          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <div className="text-center">
              <div className="text-gray-900 text-sm md:text-lg lg:text-xl mb-1 font-medium">
                Specialising in
              </div>
              <div className="text-gray-600 text-xs md:text-md lg:text-lg">React Development</div>
            </div>
            <div className="w-px bg-dusty-rose"></div>
            <div className="text-center">
              <div className="text-gray-900 text-sm md:text-lg lg:text-xl  mb-1 font-medium">
                Also offering
              </div>
              <div className="text-gray-600 text-xs md:text-md lg:text-lg">Webflow & Framer</div>
            </div>
            <div className="w-px bg-dusty-rose"></div>
            <div className="text-center">
              <div className="text-gray-90 text-sm md:text-lg lg:text-xl mb-1 font-medium">
                Plus
              </div>
              <div className="text-gray-600 text-xs md:text-md lg:text-lg">
                Technical Documentation
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-8">
            <button
              onClick={() => scrollToSection('contact')}
              className="cursor-pointer font-semibold px-8 py-3 bg-linear-to-r from-dusty-rose to-dusty-rose-dark text-white rounded-full hover:shadow-lg hover:scale-105 transition-all"
            >
              Let's Work Together
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="cursor-pointer px-8 py-3 bg-white text-gray-700 rounded-full border border-dusty-rose hover:border-dusty-rose-dark hover:shadow-md transition-all"
            >
              View Services
            </button>
          </div>

          <div className="flex justify-center gap-6 pt-6">
            <a
              href="https://github.com/matildedacosta"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-dusty-rose transition-colors"
            >
              <Github size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/matildedacosta/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-dusty-rose transition-colors"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="mailto:matildecosta.freelancing@gmail.com"
              className="text-gray-500 hover:text-dusty-rose transition-colors"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
