import React from 'react';
import { ArrowRight, Download, Mail, Code2, Terminal, CheckCircle2, Sparkles, MapPin } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo, stats } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background glowing orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-indigo-600/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[300px] h-[300px] bg-cyan-600/10 rounded-full blur-[90px] pointer-events-none" />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b0f_1px,transparent_1px),linear-gradient(to_bottom,#1e293b0f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Action */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs font-medium shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Open to Full Stack / Backend Opportunities</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.15]">
              Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
              <br />
              <span className="text-slate-200 text-3xl sm:text-5xl font-bold">
                Full Stack & Backend Developer
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Specialized in building high-performance web platforms with <span className="text-indigo-400 font-medium">MEAN & MERN stacks</span>, integrating intelligent <span className="text-purple-400 font-medium">ChatGPT / AI workflows</span>, and architecting scalable RESTful backends.
            </p>

            {/* Quick Meta */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400 font-mono">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                {personalInfo.location}
              </span>
              <span>•</span>
              <span className="text-emerald-400 font-medium">1.5+ Years Experience</span>
              <span>•</span>
              <span className="text-indigo-300 font-medium">B.Tech CSE (9.0 CGPA)</span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all hover:-translate-y-0.5"
              >
                <span>View Featured Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-slate-200 bg-slate-900 border border-slate-700/80 hover:bg-slate-800 hover:border-indigo-500/50 transition-all hover:-translate-y-0.5 shadow-sm"
              >
                <Download className="w-4 h-4 text-indigo-400" />
                <span>View / Download CV</span>
              </button>
            </div>

            {/* Social Links */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-4">
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold font-mono">Connect:</span>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-indigo-400 hover:border-indigo-500/40 hover:bg-slate-800 transition-all"
                title="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-indigo-400 hover:border-indigo-500/40 hover:bg-slate-800 transition-all"
                title="GitHub Profile"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.email}
                className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-indigo-400 hover:border-indigo-500/40 hover:bg-slate-800 transition-all"
                title="Email Me"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.leetcode}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-xs font-mono text-slate-300 hover:text-amber-400 hover:border-amber-500/40 hover:bg-slate-800 transition-all flex items-center gap-1.5"
                title="LeetCode Profile"
              >
                <Code2 className="w-3.5 h-3.5 text-amber-400" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Code Card / Profile Highlight */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-full max-w-md bg-slate-900/80 border border-slate-800/90 rounded-2xl shadow-2xl backdrop-blur-md overflow-hidden card-hover">
              {/* Terminal header */}
              <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3 h-3 text-indigo-400" />
                    developer-profile.ts
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase bg-indigo-500/10 text-indigo-300 px-2 py-0.5 rounded border border-indigo-500/20">
                  TypeScript
                </span>
              </div>

              {/* Code editor content */}
              <div className="p-5 font-mono text-xs leading-relaxed overflow-x-auto space-y-1">
                <div>
                  <span className="text-purple-400">const</span>{' '}
                  <span className="text-blue-400">developer</span>{' '}
                  <span className="text-slate-400">=</span> {'{'}
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">name:</span>{' '}
                  <span className="text-emerald-400">'{personalInfo.name}'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">role:</span>{' '}
                  <span className="text-emerald-400">'Full Stack Software Developer'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">company:</span>{' '}
                  <span className="text-emerald-400">'Selegic India Pvt Ltd'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">experience:</span>{' '}
                  <span className="text-amber-400">1.5</span> <span className="text-slate-500">// years</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">primaryStack:</span> [
                  <span className="text-indigo-300">'Angular'</span>,{' '}
                  <span className="text-indigo-300">'React'</span>,{' '}
                  <span className="text-indigo-300">'Node.js'</span>,{' '}
                  <span className="text-indigo-300">'MongoDB'</span>],
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">aiIntegration:</span>{' '}
                  <span className="text-emerald-400">'ChatGPT API & LLM Pipelines'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">academicScore:</span>{' '}
                  <span className="text-amber-400">'9.0 / 10 CGPA'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">availability:</span>{' '}
                  <span className="text-emerald-400">'Immediate / Actively Interviewing'</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-400">passionateAbout:</span> [
                  <span className="text-cyan-300">'Scalable APIs'</span>,{' '}
                  <span className="text-cyan-300">'Clean Architecture'</span>,{' '}
                  <span className="text-cyan-300">'AI Agents'</span>]
                </div>
                <div>{'};'}</div>
                
                <div className="pt-3 text-slate-500 italic">
                  // Ready to engineer impactful systems
                </div>
                <div className="text-indigo-400 flex items-center gap-1">
                  <span>&gt;</span> developer.buildProductionPlatform()
                </div>
              </div>

              {/* Card Footer with quick badges */}
              <div className="px-5 py-3 bg-slate-950/60 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Production Record
                </span>
                <span className="text-slate-500 font-mono">MEAN • MERN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-sm card-hover text-center"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400 font-mono">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 mt-1 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

