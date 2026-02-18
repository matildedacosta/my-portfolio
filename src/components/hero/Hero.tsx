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
      className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-surface to-secondary pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-black mx-auto text-xl md:text-2xl lg:text-5xl font-semibold min-h-[1.125em]">
              Hi, my name is{' '}
              <span className="text-primary inline-block min-w-0">
                <TypewriterText text="Matilde da Costa" loop={true} styles="font-logo" />
              </span>
            </h1>

            <section
              id="hero-description"
              className="text-black text-sm md:text-lg lg:text-xl px-xs"
            >
              <p>
                <span className="font-semibold">Frontend React Developer</span> with{' '}
                <span className="font-semibold">3+ years</span> of experience{' '}
                <span className="font-semibold">building products</span> at startups and tech
                companies.
              </p>
              <p>
                Offering{' '}
                <span className="font-semibold text-primary">freelance services</span> to
                bring your digital vision to life.
              </p>
            </section>
          </div>

          <div
            id="hero-key-words-services"
            className="flex flex-wrap justify-center gap-2 md:gap-4 lg:gap-6 pt-4"
          >
            <div className="text-center">
              <div className="text-black text-sm md:text-lg lg:text-lg font-medium">
                Custom Web Apps
              </div>
            </div>
            <div className="w-px bg-primary"></div>
            <div className="text-center">
              <div className="text-black text-sm md:text-lg lg:text-lg font-medium">
                Landing Pages & Sites
              </div>
            </div>
            <div className="w-px bg-primary"></div>
            <div className="text-center">
              <div className="text-black text-sm md:text-lg lg:text-lg font-medium">
                Clear Documentation
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-8">
            <button
              onClick={() => scrollToSection('contact')}
              className="cursor-pointer font-semibold px-8 py-3 bg-linear-to-r from-primary to-primary text-white rounded-full hover:shadow-lg hover:scale-105 transition-all"
            >
              Let's Work Together
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="cursor-pointer px-8 py-3 bg-off-white text-black rounded-full border border-primary hover:border-primary hover:shadow-md transition-all"
            >
              View Services
            </button>
          </div>

          <div className="flex justify-center gap-6 pt-6">
            <a
              href="https://github.com/matildedacosta"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black/60 hover:text-primary transition-colors"
            >
              <Github size={22} />
            </a>
            <a
              href="https://www.linkedin.com/in/matildedacosta/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black/60 hover:text-primary transition-colors"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="mailto:matildecosta.freelancing@gmail.com"
              className="text-black/60 hover:text-primary transition-colors"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
