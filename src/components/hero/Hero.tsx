'use client';
import { Github, Linkedin, Mail } from 'lucide-react';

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
      className="min-h-screen flex items-center justify-center bg-linear-to-br from-ivory to-dusty-rose-light pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center space-y-8">
          <div className="space-y-4">
            <h1 className="text-gray-900 max-w-4xl mx-auto text-2xl font-semibold">
              Hi, my name is <span className="text-dusty-rose-dark">Matilde da Costa</span>
            </h1>

            <section id="hero-description" className="text-gray-600 text-lg">
              <p>
                Frontend React Developer with 3+ years of experience building products at startups
                and tech companies.
              </p>
              <p>Now offering freelance services to bring your digital vision to life.</p>
            </section>
          </div>

          <div className="flex flex-wrap justify-center gap-6 pt-4">
            <div className="text-center">
              <div className="text-gray-900 mb-1">Specialising in</div>
              <div className="text-gray-600">React Development</div>
            </div>
            <div className="w-px bg-gray-300"></div>
            <div className="text-center">
              <div className="text-gray-900 mb-1">Also offering</div>
              <div className="text-gray-600">Webflow & Framer</div>
            </div>
            <div className="w-px bg-gray-300"></div>
            <div className="text-center">
              <div className="text-gray-900 mb-1">Plus</div>
              <div className="text-gray-600">Claude-Assisted Debugging</div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4 pt-8">
            <button
              onClick={() => scrollToSection('contact')}
              className="cursor-pointer px-8 py-3 bg-linear-to-r from-warm-gold to-warm-gold-light text-white rounded-full hover:shadow-lg hover:scale-105 transition-all"
            >
              Let's Work Together
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="cursor-pointer px-8 py-3 bg-white text-gray-700 rounded-full border border-soft-gray hover:border-warm-gold hover:shadow-md transition-all"
            >
              View Services
            </button>
          </div>

          <div className="flex justify-center gap-6 pt-6">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-warm-gold transition-colors"
            >
              <Github size={22} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-warm-gold transition-colors"
            >
              <Linkedin size={22} />
            </a>
            <a
              href="mailto:matildedacosta@example.com"
              className="text-gray-500 hover:text-warm-gold transition-colors"
            >
              <Mail size={22} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
