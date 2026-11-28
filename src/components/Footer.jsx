import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-theme-border bg-theme-bg text-theme-muted text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Logo & copyright */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2 text-theme-text font-bold text-sm">
              <span className="w-6 h-6 rounded bg-theme-accent text-theme-bg flex items-center justify-center text-xs font-mono font-bold">
                SG
              </span>
              <span>{personalInfo.name}</span>
            </div>
            <p className="text-theme-muted font-mono text-[11px]">
              © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
            </p>
          </div>

          {/* Center text */}
          <div className="text-theme-muted font-mono text-[11px]">
            Full Stack Developer (MEAN / MERN)
          </div>

          {/* Socials & Top Button */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-theme-card hover:bg-theme-elevated border border-theme-border text-theme-secondary hover:text-theme-text transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-lg bg-theme-card hover:bg-theme-elevated border border-theme-border text-theme-secondary hover:text-theme-text transition-colors"
              title="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-theme-card hover:bg-theme-elevated border border-theme-border text-theme-secondary hover:text-theme-text transition-colors ml-1"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
