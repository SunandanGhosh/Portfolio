import React from 'react';
import { GraduationCap, Calendar, MapPin, Check } from 'lucide-react';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-24 relative border-t border-theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-theme-accent-subtle border border-theme-accent-border text-theme-accent text-xs font-mono">
            <span>ACADEMICS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Education & <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="text-theme-secondary text-base sm:text-lg">
            Academic background in computer science and engineering principles.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-theme-card border border-theme-border shadow-sm card-hover flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Degree Title & Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="p-2.5 rounded-lg bg-theme-accent-subtle text-theme-accent border border-theme-accent-border">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded text-xs font-bold font-mono bg-theme-accent-subtle text-theme-accent border border-theme-accent-border">
                    {edu.score}
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-bold text-theme-text leading-snug">
                    {edu.degree}
                  </h3>
                  <div className="text-theme-secondary font-medium text-xs mt-1">
                    {edu.institution}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-theme-muted font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.location}
                  </span>
                </div>

                <p className="text-theme-secondary text-xs leading-relaxed pt-2 border-t border-theme-border">
                  {edu.details}
                </p>
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs text-theme-text font-mono">
                <Check className="w-3.5 h-3.5 text-theme-accent" />
                <span>{edu.badge}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
