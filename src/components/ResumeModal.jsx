import React from 'react';
import { X, Printer, Download, Mail, Phone, MapPin, ExternalLink } from 'lucide-react';
import { personalInfo, experience, projects, education } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-theme-bg border border-theme-border rounded-xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col text-theme-text">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-theme-card border-b border-theme-border shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-theme-text font-mono">Curriculum Vitae</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-theme-accent-subtle text-theme-accent border border-theme-accent-border">
              Verified
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/resume.pdf"
              download="Sunandan_Ghosh_Resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-white bg-theme-accent hover:bg-theme-accent-hover transition-colors shadow-sm"
              title="Download original PDF resume"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium text-theme-text bg-theme-elevated hover:bg-theme-card border border-theme-border transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-theme-muted hover:text-theme-text rounded-lg hover:bg-theme-elevated transition-colors cursor-pointer ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-theme-text print:text-black print:bg-white">
          
          {/* Header */}
          <div className="text-center pb-6 border-b border-theme-border">
            <h1 className="text-3xl font-extrabold text-theme-text tracking-tight">
              {personalInfo.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-theme-secondary mt-2 font-mono">
              <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-theme-accent" /> {personalInfo.email}</span>
              <span>|</span>
              <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-theme-accent" /> {personalInfo.phone}</span>
              <span>|</span>
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-theme-accent" /> {personalInfo.location}</span>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-theme-accent">
              Summary
            </h2>
            <p className="text-xs sm:text-sm text-theme-secondary leading-relaxed">
              {personalInfo.bio}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-theme-accent">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-theme-card border border-theme-border">
                <span className="font-semibold text-theme-text">Languages & Core: </span>
                <span className="text-theme-secondary">JavaScript, TypeScript, Java</span>
              </div>
              <div className="p-3 rounded-lg bg-theme-card border border-theme-border">
                <span className="font-semibold text-theme-text">Frontend: </span>
                <span className="text-theme-secondary">Angular, React, HTML5, CSS3, SCSS, Bootstrap, Tailwind</span>
              </div>
              <div className="p-3 rounded-lg bg-theme-card border border-theme-border">
                <span className="font-semibold text-theme-text">Backend & APIs: </span>
                <span className="text-theme-secondary">Node.js, Express.js, RESTful APIs, Swagger</span>
              </div>
              <div className="p-3 rounded-lg bg-theme-card border border-theme-border">
                <span className="font-semibold text-theme-text">Databases & Tools: </span>
                <span className="text-theme-secondary">MongoDB, SQL, Git, GitHub, Postman, VS Code</span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-theme-accent">
              Professional Experience
            </h2>
            {experience.map((exp, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-baseline flex-wrap">
                  <h3 className="text-sm font-bold text-theme-text">
                    {exp.company} — <span className="text-theme-secondary font-medium">{exp.role}</span>
                  </h3>
                  <span className="text-xs text-theme-muted font-mono">{exp.period} | {exp.location}</span>
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-xs text-theme-secondary leading-relaxed">
                  {exp.highlights.map((h, hIdx) => (
                    <li key={hIdx}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-theme-accent">
              Featured Projects
            </h2>
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-1.5">
                <div className="flex justify-between items-baseline flex-wrap">
                  <h3 className="text-sm font-bold text-theme-text flex items-center gap-2">
                    <span>{proj.title}</span>
                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-mono font-normal text-theme-accent hover:underline print:hidden"
                      >
                        <span>Link</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </h3>
                  <span className="text-xs text-theme-muted font-mono">{proj.company} | {proj.period}</span>
                </div>
                <p className="text-xs text-theme-secondary leading-relaxed">{proj.description}</p>
                <div className="text-[11px] text-theme-muted font-mono">
                  Technologies: {proj.tech.join(', ')}
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-theme-accent">
              Education
            </h2>
            {education.map((edu, idx) => (
              <div key={idx} className="flex justify-between items-baseline text-xs">
                <div>
                  <span className="font-bold text-theme-text">{edu.degree}</span>
                  <div className="text-theme-secondary">{edu.institution}</div>
                </div>
                <div className="text-right font-mono">
                  <span className="text-theme-text font-bold">{edu.score}</span>
                  <div className="text-theme-muted">{edu.period}</div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}
