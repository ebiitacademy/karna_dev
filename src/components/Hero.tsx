"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import {
  ArrowRight,
  Code2,
  TrendingUp,
  Zap,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Layers,
  Activity,
  Terminal,
} from "lucide-react";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[92vh] pt-32 pb-20 md:pt-40 md:pb-28 flex items-center overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[30rem] h-[30rem] bg-violet-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-medium mb-6 shadow-sm shadow-emerald-950/30">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{siteConfig.developer.availability}</span>
            </div>

            {/* Small Label */}
            <div className="flex items-center gap-2 mb-4 text-xs sm:text-sm font-semibold tracking-wider uppercase text-blue-400">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>FULL-STACK DEVELOPER & DIGITAL SOLUTIONS EXPERT</span>
            </div>

            {/* Main H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-6">
              Building Powerful{" "}
              <span className="gradient-text-accent">Websites & Mobile Apps</span>{" "}
              That Grow Your Business
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              {siteConfig.developer.heroDescription}
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-xl hover:from-blue-500 hover:to-violet-500 shadow-xl shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border border-white/15"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-slate-200 bg-surface-100/80 hover:bg-surface-200 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-200 hover:text-white"
              >
                <Layers className="w-4 h-4 text-blue-400" />
                <span>Explore My Work</span>
              </a>
            </div>

            {/* Trust highlights under Hero */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full pt-6 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Modern Clean Code</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>100% Mobile Responsive</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0" />
                <span>Technical SEO Ready</span>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Developer Visual Showcase */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            <div className="relative w-full max-w-lg">
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-violet-500/20 rounded-3xl blur-xl opacity-75" />

              {/* Main Laptop Mockup Frame */}
              <div className="relative rounded-2xl bg-surface-100/90 border border-white/[0.12] shadow-2xl backdrop-blur-xl overflow-hidden">
                {/* macOS Style Window Controls & Address Bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-[#0B0F19]/90 border-b border-white/[0.08]">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-surface-200/80 rounded-md border border-white/[0.06] text-[11px] text-slate-400 font-mono">
                    <span className="text-emerald-400">🔒</span>
                    <span>https://production-app.dev</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                    <span className="text-[10px] text-slate-400 font-mono">LIVE</span>
                  </div>
                </div>

                {/* Laptop Screen Content: SaaS Dashboard Mockup */}
                <div className="p-5 space-y-4 bg-gradient-to-b from-surface-100/95 to-[#070b14]/95">
                  {/* Top Bar inside app */}
                  <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400">
                        <Code2 className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-slate-200">Production Dashboard</div>
                        <div className="text-[10px] text-slate-400">Next.js 14 • High Availability</div>
                      </div>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[10px] text-blue-300 font-mono">
                      <span>99.98% SLA</span>
                    </div>
                  </div>

                  {/* 3 Metrics Cards inside dashboard */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="p-2.5 rounded-xl bg-surface-200/60 border border-white/[0.06]">
                      <div className="text-[10px] text-slate-400">Lighthouse</div>
                      <div className="text-base font-bold text-emerald-400 flex items-center gap-1">
                        100/100
                      </div>
                      <div className="text-[9px] text-emerald-500/90 font-medium">Core Web Vitals</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-surface-200/60 border border-white/[0.06]">
                      <div className="text-[10px] text-slate-400">Traffic (MoM)</div>
                      <div className="text-base font-bold text-cyan-400 flex items-center gap-1">
                        +148%
                      </div>
                      <div className="text-[9px] text-cyan-500/90 font-medium">SEO Optimized</div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-surface-200/60 border border-white/[0.06]">
                      <div className="text-[10px] text-slate-400">Avg Latency</div>
                      <div className="text-base font-bold text-violet-400 flex items-center gap-1">
                        28ms
                      </div>
                      <div className="text-[9px] text-violet-400/90 font-medium">Global Edge</div>
                    </div>
                  </div>

                  {/* Mini Visual Chart Bar */}
                  <div className="p-3 rounded-xl bg-surface-200/40 border border-white/[0.06]">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                      <span className="flex items-center gap-1.5 font-medium text-slate-300">
                        <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                        Organic Traffic Growth
                      </span>
                      <span className="text-emerald-400 font-mono text-[10px]">Optimal ↑</span>
                    </div>
                    <div className="h-14 flex items-end gap-1.5 pt-2">
                      {[35, 45, 40, 60, 55, 75, 70, 85, 92, 100].map((val, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                          <div
                            className="w-full rounded-t-sm bg-gradient-to-t from-blue-600 to-cyan-400 opacity-80 hover:opacity-100 transition-opacity"
                            style={{ height: `${val}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Code Editor Element (Top-Right / Overlap) */}
              <div className="absolute -top-6 -right-4 sm:-right-8 w-64 p-3 rounded-xl bg-[#090d16]/95 border border-indigo-500/30 shadow-xl backdrop-blur-xl hidden sm:block animate-float">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.08] text-[10px] text-slate-400">
                  <span className="flex items-center gap-1.5 font-mono text-indigo-300">
                    <Terminal className="w-3 h-3 text-indigo-400" />
                    solutions.config.ts
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                </div>
                <div className="font-mono text-[10px] leading-relaxed text-slate-300 space-y-0.5">
                  <div>
                    <span className="text-violet-400">const</span>{" "}
                    <span className="text-blue-300">stack</span> = [
                  </div>
                  <div className="pl-3 text-cyan-300">&quot;Next.js&quot;, &quot;Mobile App&quot;,</div>
                  <div className="pl-3 text-cyan-300">&quot;SEO Engine&quot;, &quot;Support&quot;</div>
                  <div>];</div>
                  <div className="pt-1">
                    <span className="text-emerald-400">export default</span> ready;
                  </div>
                </div>
              </div>

              {/* Floating Mobile Smartphone Element (Bottom-Right / Overlap) */}
              <div className="absolute -bottom-8 -right-3 sm:-right-6 w-44 rounded-2xl bg-[#0B0F19]/95 border border-cyan-500/30 p-2.5 shadow-2xl backdrop-blur-xl hidden sm:block animate-float-delayed">
                <div className="w-8 h-1 bg-slate-700 rounded-full mx-auto mb-2" />
                <div className="rounded-xl bg-surface-200/80 p-2 border border-white/[0.06] text-center space-y-1.5">
                  <div className="flex items-center justify-center gap-1 text-[10px] text-cyan-300 font-medium">
                    <Activity className="w-3 h-3 text-cyan-400" />
                    <span>Mobile App Ready</span>
                  </div>
                  <div className="text-[11px] font-bold text-white">iOS & Android</div>
                  <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 w-4/5" />
                  </div>
                  <div className="text-[9px] text-slate-400">Touch-Optimized UX</div>
                </div>
              </div>

              {/* Performance Indicator Badge (Bottom-Left) */}
              <div className="absolute -bottom-5 -left-3 sm:-left-6 px-3.5 py-2 rounded-xl bg-[#090d16]/95 border border-emerald-500/30 shadow-xl backdrop-blur-xl flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-white">Lighthouse Performance</div>
                  <div className="text-[10px] text-emerald-400 font-mono">100 / 100 Speed Score</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
