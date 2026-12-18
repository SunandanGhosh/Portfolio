import React, { useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';
import { projects } from '../data/portfolioData';

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const categories = ['All', 'Enterprise', 'AI & Full Stack', 'MERN Stack'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="projects" className="py-24 relative border-t border-theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-theme-accent-subtle border border-theme-accent-border text-theme-accent text-xs font-mono">
            <span>PROJECTS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Featured <span className="gradient-text">Work & Systems</span>
          </h2>
          <p className="text-theme-secondary text-base sm:text-lg">
            Production-grade web platforms and full-stack applications.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  filter === cat
                    ? 'bg-theme-accent text-theme-accent-text font-semibold shadow-sm'
                    : 'bg-theme-card text-theme-secondary border border-theme-border hover:text-theme-text hover:border-theme-accent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isExpanded = expandedId === project.id;
            return (
              <div
                key={project.id}
                className="flex flex-col justify-between rounded-xl bg-theme-card border border-theme-border overflow-hidden shadow-sm card-hover"
              >
                {/* Project Header Banner */}
                <div className="p-6 bg-theme-elevated/50 border-b border-theme-border relative overflow-hidden">
                  <div className="relative z-10 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-block px-2.5 py-0.5 rounded text-[10px] font-mono uppercase bg-theme-accent-subtle text-theme-accent border border-theme-accent-border">
                        {project.category}
                      </div>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium text-theme-text bg-theme-card border border-theme-border hover:border-theme-accent hover:text-theme-accent transition-colors"
                          title={`Open ${project.title}`}
                        >
                          <span>Link</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-theme-text tracking-tight leading-snug">
                      {project.title}
                    </h3>
                    <div className="text-xs text-theme-muted font-mono">
                      {project.company} • {project.period}
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-theme-secondary text-sm leading-relaxed mb-4">
                      {project.description}
                    </p>

                    {/* Bullet Points */}
                    <div className="space-y-2.5">
                      <div className="text-xs font-mono uppercase tracking-wider text-theme-muted font-semibold">
                        Highlights:
                      </div>
                      <ul className="space-y-2">
                        {project.points.slice(0, isExpanded ? project.points.length : 2).map((point, pIdx) => (
                          <li key={pIdx} className="text-xs text-theme-secondary leading-relaxed flex items-start gap-2">
                            <span className="text-theme-accent font-bold">•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {project.points.length > 2 && (
                        <button
                          onClick={() => toggleExpand(project.id)}
                          className="inline-flex items-center gap-1 text-xs text-theme-accent hover:underline font-mono pt-1 transition-colors cursor-pointer"
                        >
                          {isExpanded ? (
                            <>Show Less <ChevronUp className="w-3.5 h-3.5" /></>
                          ) : (
                            <>More Details ({project.points.length - 2} more) <ChevronDown className="w-3.5 h-3.5" /></>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Tech Stack Chips */}
                  <div className="pt-4 border-t border-theme-border mt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[11px] font-mono bg-theme-elevated text-theme-secondary border border-theme-border"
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
