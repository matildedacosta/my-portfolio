'use client';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { NAV_SECTIONS } from '../header/Header';

export function Footer() {
  return (
    <footer className="bg-linear-to-br from-gray-100 to-dusty-rose-light text-gray-700 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <h3 className="mb-4">Matilde da Costa</h3>
            <p className="text-gray-500">
              Frontend React Developer creating beautiful, functional web experiences. Available for
              freelance projects.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-regular">Quick Links</h3>
            <div className="space-y-2">
              {NAV_SECTIONS.map((section) => (
                <a
                  key={section.id}
                  id={`footer-link-${section.id}`}
                  href={`#${section.id}`}
                  className="block text-gray-500 hover:text-dusty-rose-dark transition-colors"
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
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:matilde@example.com"
                className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
            <p className="text-gray-500">Let's create something beautiful together</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center text-gray-500">
          <p className="flex items-center justify-center gap-2">
            Designed with Figma Make & Built by Matilde da Costa © 2025
          </p>
        </div>
      </div>
    </footer>
  );
}
