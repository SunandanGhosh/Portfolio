import React from 'react';
import { GraduationCap, Award, Calendar, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { education } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-24 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-medium">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>ACADEMIC FOUNDATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Education & <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Solid foundations in computer science principles, algorithms, and engineering.
          </p>
        </div>

        {/* Education Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {education.map((edu, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/90 shadow-xl backdrop-blur-sm card-hover flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Degree Title & Badge */}
                <div className="flex items-start justify-between gap-3">
                  <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold font-mono bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {edu.score}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-100 leading-snug">
                    {edu.degree}
                  </h3>
                  <div className="text-indigo-400 font-semibold text-sm mt-1">
                    {edu.institution}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-mono">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                    {edu.period}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                    {edu.location}
                  </span>
                </div>

                <p className="text-slate-300 text-xs leading-relaxed pt-2 border-t border-slate-800/80">
                  {edu.details}
                </p>
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs text-indigo-300 font-medium font-mono">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>{edu.badge}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

