'use client';
import { NAV_SECTIONS } from '../header/Header';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-linear-to-br from-deep-navy to-deep-navy-dark text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="mb-4 font-fraunces">Matilde da Costa</h3>
            <p className="text-gray-300">
              Frontend React Developer creating beautiful, functional web experiences. Available for
              freelance projects.
            </p>
          </div>

          <div>
            <h3 className="mb-4">Quick Links</h3>
            <div className="space-y-2">
              {NAV_SECTIONS.map((section) => (
                <a
                  key={section.id}
                  id={`footer-link-${section.id}`}
                  href={`#${section.id}`}
                  className="block text-gray-300 hover:text-dusty-rose transition-colors"
                >
                  {section.title}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4">Connect</h3>
            <div className="flex gap-4 mb-6">
              <a
                href="https://github.com/matildedacosta"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-dusty-rose/20 transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/matildedacosta/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-dusty-rose/20 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:matildecosta.freelancing@gmail.com"
                className="p-2 bg-white/10 rounded-lg hover:bg-dusty-rose/20 transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
            <p className="text-gray-300">Let's create something beautiful together</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-gray-400">
          <p className="flex items-center justify-center gap-2">
            Designed & Built With Framer Make by Matilde da Costa © 2025
          </p>
        </div>
      </div>
    </footer>
  );
}
