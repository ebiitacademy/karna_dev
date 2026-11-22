"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import {
  Globe,
  Smartphone,
  TrendingUp,
  ShieldCheck,
  Check,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function Services() {
  const iconMap: Record<string, React.ElementType> = {
    Globe,
    Smartphone,
    TrendingUp,
    ShieldCheck,
  };

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[25rem] bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Comprehensive Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            What I Can Do <span className="gradient-text-accent">For You</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            High-caliber engineering, user-centered mobile design, technical search optimization, and uninterrupted maintenance for ambitious businesses.
          </p>
        </div>

        {/* 4 Premium Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {siteConfig.services.map((service, index) => {
            const Icon = iconMap[service.iconName] || Globe;
            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-surface-100/70 border border-white/[0.08] p-8 backdrop-blur-xl hover:border-blue-500/40 hover:bg-surface-200/80 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 flex flex-col justify-between"
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-violet-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Card Header: Icon & Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600/30 to-indigo-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400 group-hover:scale-105 group-hover:text-cyan-300 transition-all duration-300 shadow-md shadow-blue-500/10">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-[11px] font-mono tracking-wider font-semibold uppercase px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-slate-300">
                      {service.badge}
                    </span>
                  </div>

                  {/* Service Title */}
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {service.title}
                  </h3>

                  {/* Required Exact Description */}
                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                    {service.fullDesc}
                  </p>

                  {/* Features List */}
                  <div className="pt-4 border-t border-white/[0.08] mb-8">
                    <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                      Key Capabilities Included:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.features.map((feature, fIndex) => (
                        <li
                          key={fIndex}
                          className="flex items-center gap-2 text-xs sm:text-sm text-slate-300"
                        >
                          <span className="w-4 h-4 rounded-full bg-blue-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="pt-2">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-cyan-300 transition-colors group-hover:translate-x-1 duration-200"
                  >
                    <span>Request a consultation for {service.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
