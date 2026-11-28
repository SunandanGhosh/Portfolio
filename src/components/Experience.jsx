import React from 'react';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';
import { experience } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative border-t border-theme-border bg-theme-elevated/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-theme-accent-subtle border border-theme-accent-border text-theme-accent text-xs font-mono">
            <span>CAREER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Work <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-theme-secondary text-base sm:text-lg">
            1.5 years of software engineering in production web systems.
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {experience.map((exp, idx) => (
            <div
              key={idx}
              className="relative pl-6 sm:pl-8 border-l border-theme-border group"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-theme-accent group-hover:scale-125 transition-transform" />

              {/* Card Container */}
              <div className="p-6 sm:p-8 rounded-xl bg-theme-card border border-theme-border shadow-sm card-hover space-y-5">
                
                {/* Header Info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-theme-border pb-5">
                  <div>
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h3 className="text-xl font-bold text-theme-text">{exp.role}</h3>
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-mono uppercase bg-theme-accent-subtle text-theme-accent border border-theme-accent-border">
                        {exp.type}
                      </span>
                    </div>
                    <div className="text-theme-secondary font-semibold text-sm mt-1">
                      {exp.company}
                    </div>
                  </div>

                  <div className="flex flex-col sm:items-end text-xs text-theme-muted font-mono gap-1">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-theme-accent" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-theme-accent" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <p className="text-theme-secondary text-sm leading-relaxed">
                  {exp.summary}
                </p>

                {/* Key Bullet Points */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-theme-muted font-bold">
                    Key Contributions:
                  </h4>
                  <ul className="space-y-2">
                    {exp.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 text-theme-secondary text-sm leading-relaxed">
                        <ChevronRight className="w-4 h-4 text-theme-accent mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges */}
                <div className="pt-3 border-t border-theme-border">
                  <span className="text-xs font-mono text-theme-muted block mb-2 font-medium">
                    Technologies:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded text-xs font-mono bg-theme-elevated text-theme-text border border-theme-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
