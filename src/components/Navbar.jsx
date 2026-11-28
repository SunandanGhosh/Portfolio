import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Navbar({ onOpenResume }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-theme-bg/90 backdrop-blur-md border-b border-theme-border shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 rounded-lg bg-theme-accent text-white flex items-center justify-center font-bold text-sm shadow-sm group-hover:scale-105 transition-transform">
              SG
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-theme-text text-sm tracking-tight">
                {personalInfo.name}
              </span>
              <span className="text-[11px] text-theme-muted font-mono tracking-wide">
                Full Stack Developer
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-xs uppercase tracking-wider font-mono text-theme-secondary hover:text-theme-text transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium text-theme-secondary bg-theme-card border border-theme-border hover:border-theme-accent transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-theme-accent hover:bg-theme-accent-hover transition-all shadow-sm"
              >
                <span>Hire Me</span>
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenResume}
              className="p-1.5 text-theme-secondary bg-theme-card border border-theme-border rounded-lg text-xs flex items-center gap-1 font-mono"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CV</span>
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-theme-secondary hover:text-theme-text rounded-lg hover:bg-theme-card transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {isOpen && (
        <div className="md:hidden bg-theme-bg/95 backdrop-blur-xl border-b border-theme-border px-4 pt-4 pb-6 mt-2 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-theme-secondary hover:text-theme-text hover:bg-theme-card rounded-lg transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-2.5 rounded-lg text-xs font-semibold text-white bg-theme-accent hover:bg-theme-accent-hover transition-colors"
            >
              Get In Touch
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
