'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavigationItem {
  label: string;
  href: string;
  section: string;
}

const navigationItems: NavigationItem[] = [
  { label: 'Home', href: '/', section: 'hero' },
  { label: 'Features', href: '/', section: 'features' },
  { label: 'Benefits', href: '/', section: 'benefits' },
  { label: 'Testimonials', href: '/', section: 'testimonials' },
  { label: 'Pricing', href: '/', section: 'pricing' },
  { label: 'About', href: '/', section: 'about' },
  { label: 'Contact', href: '/', section: 'contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);

      // Update active section based on scroll position
      const sections = navigationItems.map(item => item.section);
      const currentSection = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (section: string) => {
    setIsOpen(false);

    if (section === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(section);
      if (element) {
        const offsetTop = element.offsetTop - 80;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      }
    }
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a
              href="/"
              onClick={e => {
                e.preventDefault();
                handleNavClick('hero');
              }}
              className="text-xl font-bold text-foreground hover:text-primary transition-colors duration-200"
            >
              <span data-editable="logoText">InvoiceFlow</span>
            </a>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigationItems.map(item => (
                <button
                  key={item.section}
                  onClick={() => handleNavClick(item.section)}
                  className={`px-3 py-2 text-sm font-medium transition-all duration-200 hover:text-primary relative ${
                    activeSection === item.section
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <span data-editable={`nav${item.label}`}>{item.label}</span>
                  {activeSection === item.section && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full transition-all duration-200" />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <button
              onClick={() => handleNavClick('contact')}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <span data-editable="ctaText">Get Started</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-colors duration-200"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      <div
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
        }`}
      >
        <div className="px-2 pt-2 pb-3 space-y-1 bg-background/95 backdrop-blur-md border-b border-border shadow-lg">
          {navigationItems.map(item => (
            <button
              key={item.section}
              onClick={() => handleNavClick(item.section)}
              className={`block w-full text-left px-3 py-2 text-base font-medium transition-all duration-200 rounded-md ${
                activeSection === item.section
                  ? 'text-primary bg-accent'
                  : 'text-muted-foreground hover:text-foreground hover:bg-accent'
              }`}
            >
              <span data-editable={`navMobile${item.label}`}>{item.label}</span>
            </button>
          ))}

          {/* Mobile CTA Button */}
          <div className="pt-4 pb-2">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-lg text-base font-medium hover:bg-primary/90 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <span data-editable="ctaTextMobile">Get Started</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
