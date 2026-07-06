import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteData } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Packages', href: '#packages' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 bg-bg-light ${
        isScrolled ? 'border-b border-text-dark/10 py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0">
            <a href="#" className="flex flex-col">
              <span className="text-2xl font-serif font-bold tracking-tight text-primary uppercase">Safari Travels Kenya</span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-accent">Explore Africa • Experience Adventure</span>
            </a>
          </div>
          
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs uppercase font-bold tracking-widest opacity-40 hover:opacity-100 transition-opacity text-text-dark"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex">
            <a
              href="#packages"
              className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs transition-colors"
            >
              Book Now
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-text-dark"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-bg-light shadow-lg overflow-hidden border-b border-text-dark/10"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block px-3 py-3 text-xs uppercase font-bold tracking-widest text-text-dark opacity-60 hover:opacity-100 rounded-md"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#packages"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block mt-4 text-center bg-primary hover:bg-primary-hover text-white px-3 py-4 rounded-full uppercase tracking-widest text-xs font-bold"
              >
                Book Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
