import React from 'react';
import { Layout, Server, Database, Cpu, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-5 h-5 text-theme-accent" />;
      case 'Server':
        return <Server className="w-5 h-5 text-theme-accent" />;
      case 'Database':
        return <Database className="w-5 h-5 text-theme-accent" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-theme-accent" />;
      default:
        return <Sparkles className="w-5 h-5 text-theme-accent" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative border-t border-theme-border bg-theme-elevated/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-theme-accent-subtle border border-theme-accent-border text-theme-accent text-xs font-mono">
            <span>SKILLS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Technical <span className="gradient-text">Competencies</span>
          </h2>
          <p className="text-theme-secondary text-base sm:text-lg">
            Tools, languages, and frameworks leveraged across production systems.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-xl bg-theme-card border border-theme-border shadow-sm card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-theme-border">
                  <div className="p-2 rounded-lg bg-theme-accent-subtle border border-theme-accent-border">
                    {getIcon(cat.icon)}
                  </div>
                  <h3 className="text-sm font-bold text-theme-text">{cat.category}</h3>
                </div>

                <ul className="space-y-2.5">
                  {cat.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-theme-secondary font-medium flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-theme-accent"></span>
                        {skill.name}
                      </span>
                      <span className="text-[11px] font-mono text-theme-muted">
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom tag */}
              <div className="mt-6 pt-3 border-t border-theme-border text-[11px] font-mono text-theme-muted text-right">
                {cat.skills.length} skills
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Banner */}
        <div className="mt-12 p-6 rounded-xl bg-theme-card border border-theme-border shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-sm font-bold text-theme-text">Need scalable backend APIs or responsive frontends?</h4>
            <p className="text-xs text-theme-secondary">
              Proficient in architecting custom microservices, REST APIs with Express/Node, and responsive Angular & React interfaces.
            </p>
          </div>
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-lg text-xs font-mono font-semibold text-white bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-500 hover:from-sky-500 hover:to-indigo-600 transition-all shadow-md shadow-sky-500/25 whitespace-nowrap cursor-pointer"
          >
            Get In Touch
          </a>
        </div>

      </div>
    </section>
  );
}
