"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import {
  CheckCircle2,
  Cpu,
  MonitorSmartphone,
  Search,
  MessageSquare,
  Headphones,
  Award,
} from "lucide-react";

export function WhyChooseMe() {
  const iconMap: Record<string, React.ElementType> = {
    CheckCircle2,
    Cpu,
    MonitorSmartphone,
    Search,
    MessageSquare,
    Headphones,
  };

  return (
    <section className="py-24 relative overflow-hidden bg-surface-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Value Proposition</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Why Partner <span className="gradient-text-accent">With Me?</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Direct collaboration with an experienced full-stack engineer and SEO specialist who cares about your business outcomes as much as you do.
          </p>
        </div>

        {/* 6 Core Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteConfig.whyChooseMe.map((item, index) => {
            const Icon = iconMap[item.icon] || CheckCircle2;
            return (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-surface-100/60 border border-white/[0.08] hover:border-blue-500/30 hover:bg-surface-100/90 transition-all duration-300 backdrop-blur-md hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-500/5 flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 group-hover:bg-gradient-to-tr group-hover:from-blue-600 group-hover:to-violet-600 group-hover:text-white transition-all duration-300 mb-6 shadow-sm">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-blue-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
