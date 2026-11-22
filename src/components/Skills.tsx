"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import {
  Code2,
  Server,
  Database,
  Wrench,
  Cpu,
  Layers,
  Terminal,
  Sparkles,
} from "lucide-react";

export function Skills() {
  const groups = [
    {
      name: "Frontend",
      description: "Modern, reactive, accessible user interfaces",
      icon: Code2,
      skills: siteConfig.skills.frontend,
      accentColor: "from-blue-500/20 to-cyan-500/20",
      borderColor: "border-blue-500/30",
      textColor: "text-blue-400",
    },
    {
      name: "Backend",
      description: "Fast, scalable APIs and server logic",
      icon: Server,
      skills: siteConfig.skills.backend,
      accentColor: "from-indigo-500/20 to-violet-500/20",
      borderColor: "border-indigo-500/30",
      textColor: "text-indigo-400",
    },
    {
      name: "Database",
      description: "Relational & NoSQL persistence engines",
      icon: Database,
      skills: siteConfig.skills.database,
      accentColor: "from-emerald-500/20 to-teal-500/20",
      borderColor: "border-emerald-500/30",
      textColor: "text-emerald-400",
    },
    {
      name: "Tools",
      description: "Deployment, version control & developer workflows",
      icon: Wrench,
      skills: siteConfig.skills.tools,
      accentColor: "from-violet-500/20 to-purple-500/20",
      borderColor: "border-violet-500/30",
      textColor: "text-violet-400",
    },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Tech Stack</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Technologies I <span className="gradient-text-accent">Work With</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            A production-proven technology stack selected for security, maintainability, and blistering execution speeds.
          </p>
        </div>

        {/* 4 Grouped Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {groups.map((group, idx) => {
            const GroupIcon = group.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-surface-100/70 border border-white/[0.08] p-6 backdrop-blur-xl hover:border-white/[0.16] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${group.accentColor} border ${group.borderColor} flex items-center justify-center ${group.textColor}`}
                    >
                      <GroupIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{group.name}</h3>
                      <p className="text-[11px] text-slate-400">{group.description}</p>
                    </div>
                  </div>

                  {/* Skills Grid */}
                  <div className="space-y-2 mt-5">
                    {group.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-surface-200/50 border border-white/[0.04] hover:border-white/[0.1] hover:bg-surface-200/80 transition-all duration-150 group"
                      >
                        <span className="text-sm font-medium text-slate-200 group-hover:text-white">
                          {skill.name}
                        </span>
                        <span className="text-[10px] font-mono font-medium text-slate-400 bg-black/30 px-2 py-0.5 rounded border border-white/[0.06]">
                          Active
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/[0.06] text-[11px] text-slate-500 font-mono text-center">
                  Production Verified
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
