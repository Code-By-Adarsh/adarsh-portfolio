'use client';

import Image from 'next/image';
import { 
  ArrowRight, 
  Github, 
  Linkedin, 
  Twitter, 
  ShieldCheck, 
  Download, 
  Terminal, 
  CheckCircle2,
  Mail
} from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function Hero() {
  const { personal } = portfolioData;

  return (
    <section className="relative min-h-[88vh] lg:min-h-[92vh] pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 flex items-center justify-center overflow-hidden">
      {/* Decorative radial blur spotlights */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[600px] h-[280px] sm:h-[400px] bg-gradient-to-tr from-cyan-500/20 via-indigo-600/15 to-transparent blur-3xl pointer-events-none rounded-full -z-10" />
      <div className="absolute bottom-10 right-4 sm:right-10 w-56 sm:w-80 h-56 sm:h-80 bg-brand-accent/15 blur-3xl pointer-events-none rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Text & CTAs */}
          <div className="lg:col-span-7 min-w-0 flex flex-col items-start space-y-5 sm:space-y-6">
            
            {/* Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 px-3 py-1.5 rounded-2xl sm:rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[11px] sm:text-xs font-medium tracking-wide shadow-sm shadow-cyan-500/10 backdrop-blur-sm max-w-full">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{personal.statusBadge}</span>
              <span className="text-slate-500 hidden sm:inline">•</span>
              <span className="text-slate-300 hidden sm:inline">Web3 &amp; Automation</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-2 w-full">
              <h1 className="text-3xl min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
                Hi, I&apos;m{' '}
                <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                  {personal.shortName}
                </span>
              </h1>
              <h2 className="text-lg sm:text-2xl font-semibold text-slate-300 leading-snug">
                {personal.tagline}
              </h2>
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base lg:text-lg text-slate-400 max-w-2xl leading-relaxed">
              Hands-on manual and automation QA across <span className="text-cyan-300 font-medium">Web3</span>, <span className="text-cyan-300 font-medium">e-commerce</span>, and <span className="text-cyan-300 font-medium">SaaS applications</span>. Skilled in STLC-driven test design, defect management, and API testing with <span className="text-indigo-300 font-medium">Selenium/Java</span>, <span className="text-cyan-300 font-medium">Playwright/JavaScript</span>, and Postman. Proven experience leading QA teams and building <span className="text-cyan-300 font-medium">CodeDropz</span> &amp; <a href="https://www.skillta.tech" target="_blank" rel="noreferrer" className="text-cyan-400 underline decoration-cyan-500/40 hover:decoration-cyan-400 font-medium">SkillTa</a>.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2 group"
              >
                <span>View Tested Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="/Adarsh_Mishra_Resume.pdf"
                download="Adarsh_Mishra_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-cyan-950/40 hover:bg-cyan-900/50 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 font-semibold text-sm transition-all flex items-center justify-center gap-2 shadow-sm shadow-cyan-500/10 group"
              >
                <Download className="w-4 h-4 text-cyan-400 group-hover:-translate-y-0.5 transition-transform" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/70 hover:border-slate-600 font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Contact</span>
              </a>
            </div>

            {/* Social Icons row */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 text-slate-400">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Connect:</span>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <a
                  href={personal.socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-500/50 hover:bg-slate-800 transition-all"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personal.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-[#0a66c2] hover:border-[#0a66c2]/50 hover:bg-slate-800 transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={personal.socials.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-slate-800 transition-all"
                  aria-label="Twitter / X"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Avatar & Live QA Terminal Badge */}
          <div className="lg:col-span-5 min-w-0 flex flex-col items-center justify-center relative">
            
            {/* Visual Photo Card */}
            <div className="relative group max-w-full">
              {/* Outer Neon Glow Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 via-indigo-500 to-teal-400 rounded-3xl blur-lg opacity-40 group-hover:opacity-75 transition duration-700"></div>
              
              <div className="relative w-56 h-56 min-[400px]:w-64 min-[400px]:h-64 sm:w-72 sm:h-72 rounded-3xl bg-slate-950 p-2 border border-slate-700/60 shadow-2xl overflow-hidden">
                <Image
                  src={personal.avatarUrl}
                  alt={personal.name}
                  width={320}
                  height={320}
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
                  priority
                  unoptimized
                />
                
                {/* Overlay Badge */}
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 bg-slate-950/85 backdrop-blur-md border border-slate-700/70 p-2 sm:p-2.5 rounded-xl flex items-center justify-between gap-2 shadow-lg">
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-[11px] sm:text-xs font-semibold text-white truncate">Adarsh Mishra</span>
                  </div>
                  <span className="text-[9px] sm:text-[10px] font-mono text-cyan-400 bg-cyan-950/70 px-1.5 sm:px-2 py-0.5 rounded border border-cyan-800/40 shrink-0">
                    QA Automation
                  </span>
                </div>
              </div>
            </div>

            {/* QA Test Execution Card Preview */}
            <div className="w-full max-w-sm mt-6 p-3.5 rounded-2xl bg-slate-950/90 border border-slate-800/90 shadow-xl backdrop-blur-md">
              <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-800 text-[10px] sm:text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span className="truncate">playwright_test_runner.log</span>
                </div>
                <div className="flex items-center gap-1 text-emerald-400 shrink-0">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>PASS 100%</span>
                </div>
              </div>
              <div className="space-y-1.5 font-mono text-[10px] sm:text-[11px] text-slate-300">
                <div className="flex items-center justify-between gap-2 text-slate-300">
                  <span className="truncate">✔ test_playwright_codedropz_zip()</span>
                  <span className="text-cyan-400 shrink-0">190ms</span>
                </div>
                <div className="flex items-center justify-between gap-2 text-slate-300">
                  <span className="truncate">✔ test_web3_metamask_flow()</span>
                  <span className="text-cyan-400 shrink-0">240ms</span>
                </div>
                <div className="flex items-center justify-between gap-2 text-slate-300">
                  <span className="truncate">✔ test_vitest_skillta_integrity()</span>
                  <span className="text-cyan-400 shrink-0">95ms</span>
                </div>
                <div className="flex items-center justify-between gap-2 text-slate-300">
                  <span className="truncate">✔ test_ecom_checkout_bva()</span>
                  <span className="text-cyan-400 shrink-0">115ms</span>
                </div>
                <div className="pt-1.5 text-emerald-400 font-semibold border-t border-slate-800/60 flex items-center justify-between gap-2">
                  <span>Suite Result:</span>
                  <span>108 Passed • 0 Flaky</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
