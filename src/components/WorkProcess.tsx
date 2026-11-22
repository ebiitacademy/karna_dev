"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import {
  Compass,
  Layers,
  Code,
  Rocket,
  ArrowRight,
  GitCommit,
} from "lucide-react";

export function WorkProcess() {
  const iconMap: Record<string, React.ElementType> = {
    Compass,
    Layers,
    Code,
    Rocket,
  };

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <GitCommit className="w-3.5 h-3.5" />
            <span>Structured Execution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            How We Work <span className="gradient-text-accent">Together</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            A battle-tested four-step delivery process engineered to bring predictability, transparency, and top-tier quality to every engagement.
          </p>
        </div>

        {/* 4 Steps Flow */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {siteConfig.process.map((stepItem, index) => {
            const Icon = iconMap[stepItem.icon] || Compass;
            return (
              <div
                key={index}
                className="relative rounded-2xl bg-surface-100/60 border border-white/[0.08] p-7 backdrop-blur-md hover:border-violet-500/40 hover:bg-surface-100/90 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Step Number Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-3xl font-extrabold gradient-text-accent">
                      {stepItem.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-violet-300 transition-colors">
                    {stepItem.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {stepItem.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                  <span>Phase {stepItem.step}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-emerald-400">Milestone Driven</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
