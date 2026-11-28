import React from 'react';
import { Layers, Server, Cpu, Code } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: Layers,
      title: 'Full Stack Engineering (MEAN / MERN)',
      description: 'Hands-on production proficiency in building reactive web applications using Angular and React paired with Node.js/Express and MongoDB backends.',
    },
    {
      icon: Server,
      title: 'Scalable RESTful Architectures',
      description: 'Designing performant database schemas, query optimizations in MongoDB/SQL, and modular REST APIs documented with Swagger.',
    },
    {
      icon: Code,
      title: 'Component Architecture & UX',
      description: 'Created 10+ reusable component libraries cutting platform duplication, while guaranteeing cross-browser parity across modern browsers.',
    },
    {
      icon: Cpu,
      title: 'Modern Tooling & Workflows',
      description: 'Experienced in developing scalable workflows, API integrations, and developer tooling across Git, Postman, and Jira.',
    }
  ];

  return (
    <section id="about" className="py-24 relative border-t border-theme-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-theme-accent-subtle border border-theme-accent-border text-theme-accent text-xs font-mono">
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Engineering Web Systems with <span className="gradient-text">Precision</span>
          </h2>
          <p className="text-theme-secondary text-base sm:text-lg leading-relaxed">
            Core engineering pillars and technical focus areas across modern web and backend development.
          </p>
        </div>

        {/* Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-xl bg-theme-card border border-theme-border card-hover space-y-3 shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-theme-accent-subtle text-theme-accent border border-theme-accent-border">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-theme-text">{pillar.title}</h3>
                  <p className="text-theme-secondary text-xs leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
