'use client';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface SectionButton {
  title: string;
  id: string;
}

export const NAV_SECTIONS: SectionButton[] = [
  { id: 'about', title: 'about' },
  { id: 'services', title: 'services' },
  { id: 'skills', title: 'skills' },
  { id: 'work', title: 'work' },
  { id: 'references', title: 'references' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-background backdrop-blur-lg z-50 border-b border-background">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="cursor-pointer" onClick={() => scrollToSection('hero')}>
            <span className="text-2xl text-primary font-logo font-semibold">Matilde da Costa</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex space-x-8">
            {NAV_SECTIONS.map((section) => (
              <button
                key={section.id}
                id={`desktop-button-${section.id}`}
                onClick={() => scrollToSection(section.id)}
                className="text-black hover:text-primary transition-colors cursor-pointer"
              >
                {section.title}
              </button>
            ))}
            <button
              id={`mobile-button-contact`}
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-4 py-2 text-off-white cursor-pointer bg-primary border border-background hover:bg-background hover:border hover:border-primary hover:text-primary rounded-lg transition-colors"
            >
              let's work together!
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 text-black">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 space-y-2">
            {NAV_SECTIONS.map((section) => (
              <button
                key={section.id}
                id={`mobile-button-${section.id}`}
                onClick={() => scrollToSection(section.id)}
                className="block w-full text-left px-4 py-2 text-black hover:bg-background hover:text-primary rounded-lg transition-colors"
              >
                {section.title}
              </button>
            ))}
            <button
              id={`mobile-button-contact`}
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-4 py-2 text-off-white cursor-pointer bg-primary border border-background hover:bg-background hover:border hover:border-primary hover:text-primary rounded-lg transition-colors"
            >
              let's work together!
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
