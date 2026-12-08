'use client';

import Image from 'next/image';
import { portfolioData } from '@/data/portfolioData';
import {
  GitPullRequest,
  GitMerge,
  Bug,
  CheckCircle2,
  ExternalLink,
  GitCommit,
  ShieldCheck,
  FileCode2,
  Clock,
  Sparkles,
  UserCheck,
} from 'lucide-react';

export default function OpenSource() {
  const { openSourceContributions } = portfolioData;

  return (
    <section id="open-source" className="py-16 sm:py-24 relative overflow-hidden">
      {/* Subtle ambient background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[540px] h-[260px] sm:h-[360px] bg-gradient-to-tr from-violet-600/10 via-cyan-500/10 to-transparent blur-3xl pointer-events-none rounded-full -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-violet-300 bg-violet-950/50 px-3 py-1 rounded-full border border-violet-700/50 mb-3">
            <GitPullRequest className="w-3.5 h-3.5 text-violet-400" />
            <span>Open Source Contributions</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Verified Upstream{' '}
            <span className="bg-gradient-to-r from-violet-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              Open Source Impact
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-lg mt-3">
            Real-world bug discovery, reproduction, triage, and patch verification shipped to production across global developer platforms.
          </p>
        </div>

        {/* Contribution Showcase Cards */}
        <div className="space-y-10 sm:space-y-12">
          {openSourceContributions.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-slate-900/45 border border-slate-800/90 hover:border-violet-500/40 transition-all duration-300 shadow-2xl overflow-hidden backdrop-blur-md"
            >
              {/* Top Verification Banner */}
              <div className="px-4 sm:px-8 py-3.5 sm:py-4 bg-slate-950/80 border-b border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
                  <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-mono font-semibold px-2.5 sm:px-3 py-1 rounded-full bg-violet-600/20 text-violet-300 border border-violet-500/40 shrink-0">
                    <GitMerge className="w-3.5 h-3.5 text-violet-400" />
                    <span>Merged into main</span>
                  </span>
                  <span className="text-xs sm:text-sm font-mono text-slate-300 font-semibold">
                    {item.repository}
                  </span>
                  <span className="text-slate-600 hidden sm:inline">•</span>
                  <span className="text-[11px] sm:text-xs font-mono text-cyan-400">
                    {item.platform}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-mono">
                  <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-950/50 px-2.5 py-1 rounded-lg border border-emerald-800/50">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    {item.checksSummary}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-300 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800">
                    <GitCommit className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    {item.commitSha}
                  </span>
                </div>
              </div>

              {/* Main 2-Column Content */}
              <div className="p-4 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-start">
                {/* Left Column: Visual Preview + Metadata + Impact */}
                <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
                  {/* Visual Proof Screenshot */}
                  <div className="relative rounded-2xl overflow-hidden border border-slate-700/70 bg-slate-950 shadow-xl group">
                    <div className="aspect-[16/10] w-full relative overflow-hidden">
                      <Image
                        src={item.previewImage}
                        alt={`${item.title} - Issue ${item.issueNumber} and PR ${item.prNumber}`}
                        fill
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                        unoptimized
                      />
                    </div>
                    <div className="px-3 sm:px-4 py-2.5 bg-slate-950/90 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-slate-400">
                      <span className="flex items-center gap-1.5 text-slate-300">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>Verified GitHub Contribution ({item.issueNumber} → {item.prNumber})</span>
                      </span>
                      <span className="text-cyan-400">{item.mergedAt}</span>
                    </div>
                  </div>

                  {/* Title, Role & Description */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-lg bg-cyan-950/60 text-cyan-300 border border-cyan-800/50">
                        <UserCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>{item.role} (@{item.contributorHandle})</span>
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Impact Highlight Box */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/35 to-cyan-950/30 border border-emerald-700/35 space-y-1.5">
                    <div className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-emerald-400 flex items-center gap-1.5 font-semibold">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>Production Impact &amp; Maintainer Review</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 font-medium">
                      {item.impact}
                    </p>
                    <p className="text-[11px] sm:text-xs text-slate-400 font-mono pt-1">
                      Merged by: <span className="text-cyan-300">{item.mergedBy}</span>
                    </p>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {item.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] sm:text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-950 text-slate-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Direct Verification Links */}
                  <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5 sm:gap-3 pt-1">
                    <a
                      href={item.issueUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 hover:border-rose-500/50 text-xs font-semibold transition-all"
                    >
                      <Bug className="w-4 h-4 text-rose-400 shrink-0" />
                      <span>Issue {item.issueNumber}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    </a>

                    <a
                      href={item.prUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-600/90 to-indigo-600/90 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md shadow-violet-600/20 transition-all"
                    >
                      <GitMerge className="w-4 h-4 shrink-0" />
                      <span>Merged PR {item.prNumber}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>

                    <a
                      href={item.commitUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-xs font-semibold transition-all"
                    >
                      <GitCommit className="w-4 h-4 shrink-0" />
                      <span>Commit {item.commitSha}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>

                {/* Right Column: Detailed Timeline & Patch Breakdown */}
                <div className="lg:col-span-6 min-w-0 space-y-5 sm:space-y-6">
                  {/* Timeline Card */}
                  <div className="p-4 sm:p-6 rounded-2xl bg-slate-950/75 border border-slate-800/90 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <h4 className="text-xs sm:text-sm font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-2 font-semibold">
                        <Clock className="w-4 h-4 shrink-0" />
                        <span>Contribution &amp; Verification Timeline</span>
                      </h4>
                      <span className="text-[11px] font-mono text-slate-400">
                        Dec 4 – Dec 7, 2026
                      </span>
                    </div>

                    <div className="relative border-l border-slate-800 ml-2 sm:ml-2.5 space-y-6">
                      {item.timeline.map((step, sIdx) => {
                        const dotColor =
                          step.status === 'merged'
                            ? 'border-violet-400 bg-violet-500/30'
                            : step.status === 'triaged'
                            ? 'border-cyan-400 bg-cyan-500/30'
                            : 'border-rose-400 bg-rose-500/30';

                        const badgeStyle =
                          step.status === 'merged'
                            ? 'bg-violet-950/70 text-violet-300 border-violet-700/50'
                            : step.status === 'triaged'
                            ? 'bg-cyan-950/70 text-cyan-300 border-cyan-700/50'
                            : 'bg-rose-950/70 text-rose-300 border-rose-700/50';

                        return (
                          <div key={sIdx} className="relative pl-5 sm:pl-6">
                            <span
                              className={`absolute -left-[7px] top-1.5 w-3 h-3 rounded-full border-2 ${dotColor}`}
                            />
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                              <span className="text-[10px] sm:text-[11px] font-mono text-slate-400">
                                {step.date}
                              </span>
                              <span
                                className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${badgeStyle}`}
                              >
                                {step.badge}
                              </span>
                            </div>

                            <h5 className="text-sm sm:text-base font-bold text-white">
                              {step.title}
                            </h5>
                            <p className="text-xs sm:text-sm text-slate-400 mt-1 leading-relaxed">
                              {step.description}
                            </p>

                            {step.link && (
                              <a
                                href={step.link}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400 hover:text-cyan-300 mt-2 transition-colors"
                              >
                                <span>{step.linkLabel || 'Verify on GitHub'}</span>
                                <ExternalLink className="w-3 h-3 shrink-0" />
                              </a>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Root Cause & Patch Files Summary */}
                  <div className="p-4 sm:p-6 rounded-2xl bg-slate-950/75 border border-slate-800/90 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                      <h4 className="text-xs sm:text-sm font-mono uppercase tracking-wider text-cyan-400 flex items-center gap-2 font-semibold">
                        <FileCode2 className="w-4 h-4 shrink-0" />
                        <span>Verified Patch Scope</span>
                      </h4>
                      <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/50 px-2.5 py-0.5 rounded border border-emerald-800/40">
                        {item.diffStats}
                      </span>
                    </div>

                    <div className="text-xs text-slate-400 space-y-1.5 break-words">
                      <div className="font-mono text-slate-300">
                        <span className="text-rose-400">Issue:</span> {item.issueTitle}
                      </div>
                      <div className="font-mono text-slate-300">
                        <span className="text-violet-400">PR:</span> {item.prTitle}
                      </div>
                    </div>

                    <div className="space-y-2 pt-1">
                      {item.changedFiles.map((file, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3 px-3 py-2 rounded-xl bg-slate-900/70 border border-slate-800/80 font-mono text-[11px] min-w-0"
                        >
                          <span className="text-slate-300 break-all sm:truncate">{file.path}</span>
                          <span className="text-emerald-400 shrink-0">{file.changes}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
