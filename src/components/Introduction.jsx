import React from 'react';
import { ArrowRight, Download, Mail, Code2, MapPin } from 'lucide-react';
import { Github, Linkedin } from './Icons';
import { personalInfo, stats } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';

export default function Introduction({ onOpenResume }) {
  return (
    <section className="relative min-h-screen pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-color)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline, Description & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-theme-accent-subtle border border-theme-accent-border text-theme-text text-xs font-mono font-medium shadow-sm backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-theme-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-theme-accent"></span>
              </span>
              <span>Available for Full Stack Roles</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.15]">
                Hi, I'm <span className="gradient-text">{personalInfo.name}</span>
              </h1>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-theme-text">
                Full Stack Developer
              </h2>
            </div>

            {/* Subtext */}
            <p className="text-theme-secondary text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              I build reliable, scalable production platforms across <span className="text-theme-text font-semibold">MEAN & MERN stacks</span>, RESTful APIs, and responsive architectures. Let's create something impactful together.
            </p>

            {/* Quick Meta */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-theme-muted font-mono">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-theme-accent" />
                {personalInfo.location}
              </span>
              <span>•</span>
              <span className="text-theme-secondary font-medium">1.5+ Years Experience</span>
              <span>•</span>
              <span className="text-theme-secondary font-medium">B.Tech CSE (9.0 CGPA)</span>
            </div>

            {/* CTAs (Pill-shaped buttons styled to match reference) */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-xs tracking-wide text-white bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-500 hover:from-sky-500 hover:to-indigo-600 shadow-lg shadow-sky-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>Hire Me</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full font-semibold text-xs tracking-wide text-sky-400 border border-sky-400/60 bg-sky-500/5 hover:bg-sky-500/15 transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>View Work</span>
              </a>

              <button
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full font-mono font-medium text-xs tracking-wider text-theme-text bg-theme-card border border-theme-border hover:border-theme-accent transition-all hover:scale-105 active:scale-95 shadow-sm cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-theme-accent" />
                <span>Resume / CV</span>
              </button>
            </div>

            {/* Circular Social Icons */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-3">
              <a
                href={personalInfo.socials.github}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-theme-elevated/80 border border-theme-border flex items-center justify-center text-theme-secondary hover:text-white hover:border-sky-400 hover:scale-110 transition-all shadow-sm"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-theme-elevated/80 border border-theme-border flex items-center justify-center text-theme-secondary hover:text-white hover:border-sky-400 hover:scale-110 transition-all shadow-sm"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.email}
                className="w-10 h-10 rounded-full bg-theme-elevated/80 border border-theme-border flex items-center justify-center text-theme-secondary hover:text-white hover:border-sky-400 hover:scale-110 transition-all shadow-sm"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.socials.leetcode}
                target="_blank"
                rel="noreferrer"
                className="h-10 px-4 rounded-full bg-theme-elevated/80 border border-theme-border flex items-center gap-1.5 text-xs font-mono text-theme-secondary hover:text-white hover:border-sky-400 hover:scale-105 transition-all shadow-sm"
                title="LeetCode"
              >
                <Code2 className="w-3.5 h-3.5 text-theme-accent" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>

          {/* Right Column: User Portrait in Circular Frame */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <div className="relative">
              {/* Outer ambient glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/30 via-indigo-500/25 to-transparent rounded-full blur-3xl scale-95 pointer-events-none" />

              {/* Photo ring container */}
              <div className="relative p-2.5 rounded-full bg-gradient-to-tr from-sky-400/50 via-indigo-500/40 to-slate-700/30 shadow-2xl">
                <div className="w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-theme-bg shadow-inner bg-theme-elevated relative">
                  <img
                    src={profileImg}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top scale-105 transition-transform duration-500 hover:scale-110"
                    loading="eager"
                  />
                </div>

                {/* Floating badge 1: Experience */}
                <div className="absolute -bottom-2 -left-2 sm:bottom-4 sm:-left-3 px-3.5 py-1.5 rounded-full bg-theme-card/95 border border-theme-border backdrop-blur-md shadow-xl flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-mono font-medium text-theme-text">1.5+ Years Exp</span>
                </div>

                {/* Floating badge 2: Tech Stack */}
                <div className="absolute -top-2 -right-2 sm:top-4 sm:-right-3 px-3.5 py-1.5 rounded-full bg-theme-card/95 border border-theme-border backdrop-blur-md shadow-xl flex items-center gap-2">
                  <span className="text-xs font-mono font-semibold text-sky-400">MEAN & MERN</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Quick Stats Grid */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl bg-theme-card border border-theme-border card-hover text-center shadow-sm"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-theme-text font-mono">
                {stat.value}
              </div>
              <div className="text-xs text-theme-muted mt-1 font-mono uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
