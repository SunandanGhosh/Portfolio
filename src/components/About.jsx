import React from 'react';
import { Layers, Server, Cpu, CheckCircle2, Sparkles, Terminal, Code } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function About() {
  const pillars = [
    {
      icon: Layers,
      title: 'Full Stack Engineering (MEAN / MERN)',
      description: 'Hands-on production proficiency in building reactive web applications using Angular and React paired with Node.js/Express and MongoDB backends.',
      color: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20'
    },
    {
      icon: Cpu,
      title: 'AI & LLM Integration',
      description: 'Experienced in developing AI-powered workflows, integrating OpenAI ChatGPT APIs, multi-domain SME synthesizers, and automated editorial systems.',
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/20'
    },
    {
      icon: Server,
      title: 'Scalable RESTful Architectures',
      description: 'Designing performant database schemas, query optimizations in MongoDB/SQL, and modular REST APIs documented with Swagger.',
      color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
    },
    {
      icon: Code,
      title: 'Component Design & UX Consistency',
      description: 'Created 10+ reusable component libraries cutting platform duplication, while guaranteeing cross-browser parity across modern browsers.',
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
    }
  ];

  return (
    <section id="about" className="py-24 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Engineering Web Systems with <span className="gradient-text">Precision & Innovation</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
            A developer who bridges user experience with robust backend architecture and emerging AI capabilities.
          </p>
        </div>

        {/* Narrative & Pillars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Narrative Box */}
          <div className="lg:col-span-5 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-5">
            <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
              <Terminal className="w-5 h-5 text-indigo-400" />
              <span>Professional Summary</span>
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              I am a Software Developer based in <strong className="text-indigo-300">Kolkata, India</strong> with 1.5 years of industry experience creating production-grade applications.
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              At <strong className="text-indigo-300">Selegic India</strong>, I have contributed directly to enterprise-scale platforms like <strong className="text-purple-300">ENCYE</strong> (a social learning and training ecosystem) and <strong className="text-purple-300">Agentic Article</strong> (an AI content generation engine).
            </p>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Graduated with a <strong className="text-emerald-400">9.0 / 10 CGPA</strong> in Computer Science and Engineering from Techno International Batanagar, I combine a strong theoretical grounding in Data Structures and Algorithms with pragmatic full-stack execution.
            </p>

            <div className="pt-4 border-t border-slate-800/80 space-y-2 text-xs font-mono text-slate-400">
              <div className="flex justify-between">
                <span>Location:</span>
                <span className="text-slate-200">{personalInfo.location}</span>
              </div>
              <div className="flex justify-between">
                <span>Education:</span>
                <span className="text-slate-200">B.Tech CSE (2020 – 2024)</span>
              </div>
              <div className="flex justify-between">
                <span>Primary Focus:</span>
                <span className="text-indigo-400">Full Stack & Deep Backend</span>
              </div>
            </div>
          </div>

          {/* Right Core Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/90 card-hover space-y-3"
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center border ${pillar.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-slate-100">{pillar.title}</h4>
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

