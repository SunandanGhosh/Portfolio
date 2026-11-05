import React from 'react';
import { Layout, Server, Database, Cpu, CheckCircle2, Sparkles } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export default function Skills() {
  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Layout':
        return <Layout className="w-5 h-5 text-indigo-400" />;
      case 'Server':
        return <Server className="w-5 h-5 text-purple-400" />;
      case 'Database':
        return <Database className="w-5 h-5 text-cyan-400" />;
      case 'Cpu':
        return <Cpu className="w-5 h-5 text-emerald-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="skills" className="py-24 relative border-t border-slate-800/80 bg-slate-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-medium">
            <Cpu className="w-3.5 h-3.5" />
            <span>CORE COMPETENCIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Technical <span className="gradient-text">Skills & Tooling</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            A comprehensive suite of technologies, frameworks, and developer workflows I leverage daily.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800/90 shadow-xl backdrop-blur-sm card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-800/80">
                  <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/60">
                    {getIcon(cat.icon)}
                  </div>
                  <h3 className="text-base font-bold text-slate-100">{cat.category}</h3>
                </div>

                <ul className="space-y-3">
                  {cat.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="text-slate-300 font-medium flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
                        {skill.name}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-800/60 border border-slate-700/40">
                        {skill.level}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bottom tag */}
              <div className="mt-6 pt-3 border-t border-slate-800/60 text-[11px] font-mono text-slate-400 text-right">
                {cat.skills.length} competencies
              </div>
            </div>
          ))}
        </div>

        {/* Highlight Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-indigo-900/30 via-purple-900/20 to-slate-900/40 border border-indigo-500/20 backdrop-blur-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-bold text-slate-100">Looking for a specific backend or AI integration?</h4>
            <p className="text-xs sm:text-sm text-slate-400">
              Proficient in architecting custom microservices, REST APIs with Express/Node, and fine-tuned ChatGPT API prompts.
            </p>
          </div>
          <a
            href="#contact"
            className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition-colors whitespace-nowrap shadow-md shadow-indigo-600/30"
          >
            Discuss a Project
          </a>
        </div>

      </div>
    </section>
  );
}

