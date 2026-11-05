import React, { useState } from 'react';
import { Layers, Sparkles, ExternalLink, CheckCircle2, Bot, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { Github } from './Icons';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const categories = ['All', 'Enterprise / EdTech', 'AI & Full Stack', 'MERN Stack'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className="py-24 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Featured <span className="gradient-text">Projects & Systems</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Production-grade platforms and AI applications built with modern architectural standards.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  filter === cat
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => {
            const isExpanded = expandedId === project.id;
            return (
              <div
                key={project.id}
                className="flex flex-col justify-between rounded-2xl bg-slate-900/60 border border-slate-800/90 overflow-hidden shadow-xl card-hover"
              >
                {/* Project Header Banner */}
                <div className={`p-6 bg-gradient-to-r ${project.gradient} relative overflow-hidden`}>
                  <div className="absolute top-0 right-0 p-4 opacity-15">
                    {project.category.includes('AI') ? (
                      <Bot className="w-24 h-24" />
                    ) : project.category.includes('EdTech') ? (
                      <BookOpen className="w-24 h-24" />
                    ) : (
                      <Layers className="w-24 h-24" />
                    )}
                  </div>
                  
                  <div className="relative z-10 space-y-2">
                    <div className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-black/40 text-white backdrop-blur-sm border border-white/20">
                      {project.category}
                    </div>
                    <h3 className="text-xl font-bold text-white tracking-tight leading-snug">
                      {project.title}
                    </h3>
                    <div className="text-xs text-white/80 font-mono">
                      {project.company} • {project.period}
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Bullet Points */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-mono uppercase tracking-wider text-slate-400 font-semibold">
                        System Highlights:
                      </div>
                      <ul className="space-y-2">
                        {project.points.slice(0, isExpanded ? project.points.length : 2).map((point, pIdx) => (
                          <li key={pIdx} className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                            <span className="text-indigo-400 mt-0.5 font-bold">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {project.points.length > 2 && (
                        <button
                          onClick={() => toggleExpand(project.id)}
                          className="inline-flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 font-medium pt-1"
                        >
                          {isExpanded ? (
                            <>Show Less <ChevronUp className="w-3.5 h-3.5" /></>
                          ) : (
                            <>View More Details ({project.points.length - 2} more) <ChevronDown className="w-3.5 h-3.5" /></>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="pt-4 border-t border-slate-800/80 mt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-950/70 text-indigo-300 border border-slate-800"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

