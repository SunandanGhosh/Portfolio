import React from 'react';
import { X, Download, Printer, CheckCircle, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import { personalInfo, experience, projects, education, skillCategories } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-slate-100 font-mono">Curriculum Vitae</span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              Verified
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body (Scrollable resume document) */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-slate-200 print:text-black print:bg-white">
          
          {/* Header */}
          <div className="text-center pb-6 border-b border-slate-800">
            <h1 className="text-3xl font-extrabold text-slate-100 tracking-tight">
              {personalInfo.name}
            </h1>
            <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-400 mt-2 font-mono">
              <span className="flex items-center gap-1"><Mail className="w-3 h-3 text-indigo-400" /> {personalInfo.email}</span>
              <span>|</span>
              <span className="flex items-center gap-1"><Phone className="w-3 h-3 text-indigo-400" /> {personalInfo.phone}</span>
              <span>|</span>
              <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-indigo-400" /> {personalInfo.location}</span>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
              Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {personalInfo.bio}
            </p>
          </div>

          {/* Technical Skills */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="font-semibold text-slate-200">Languages & Core: </span>
                <span className="text-slate-400">JavaScript, TypeScript, Java</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="font-semibold text-slate-200">Frontend: </span>
                <span className="text-slate-400">Angular, React, HTML5, CSS3, SCSS, Bootstrap, Tailwind</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="font-semibold text-slate-200">Backend & APIs: </span>
                <span className="text-slate-400">Node.js, Express.js, RESTful APIs, Swagger</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800/80">
                <span className="font-semibold text-slate-200">Databases & AI: </span>
                <span className="text-slate-400">MongoDB, SQL, ChatGPT API, Copilot, Gemini</span>
              </div>
            </div>
          </div>

          {/* Experience */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
              Professional Experience
            </h2>
            {experience.map((exp, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-baseline flex-wrap">
                  <h3 className="text-sm font-bold text-slate-100">
                    {exp.company} — <span className="text-indigo-400 font-medium">{exp.role}</span>
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">{exp.period} | {exp.location}</span>
                </div>
                <ul className="list-disc list-inside space-y-1.5 text-xs text-slate-300 leading-relaxed">
                  {exp.highlights.map((h, hIdx) => (
                    <li key={hIdx}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="space-y-4">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
              Featured Projects
            </h2>
            {projects.map((proj) => (
              <div key={proj.id} className="space-y-1.5">
                <div className="flex justify-between items-baseline flex-wrap">
                  <h3 className="text-sm font-bold text-slate-100">
                    {proj.title}
                  </h3>
                  <span className="text-xs text-slate-400 font-mono">{proj.company} | {proj.period}</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{proj.description}</p>
                <div className="text-[11px] text-indigo-400 font-mono">
                  Technologies: {proj.tech.join(', ')}
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-400">
              Education
            </h2>
            {education.map((edu, idx) => (
              <div key={idx} className="flex justify-between items-baseline text-xs">
                <div>
                  <span className="font-bold text-slate-200">{edu.degree}</span>
                  <div className="text-slate-400">{edu.institution}</div>
                </div>
                <div className="text-right font-mono">
                  <span className="text-emerald-400 font-bold">{edu.score}</span>
                  <div className="text-slate-500">{edu.period}</div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  );
}

