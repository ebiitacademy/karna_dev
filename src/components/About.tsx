"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import {
  Code,
  Smartphone,
  Search,
  Wrench,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
} from "lucide-react";

export function About() {
  const highlights = [
    { title: "Custom Web Development", icon: Code, desc: "Bespoke web applications built to scale with clean architecture." },
    { title: "Full-Stack Application Development", icon: Zap, desc: "End-to-end frontend interfaces and robust backend APIs." },
    { title: "Responsive Website Development", icon: Smartphone, desc: "Mobile-first layouts ensuring flawless viewing on any device." },
    { title: "Mobile Application Solutions", icon: Smartphone, desc: "Intuitive mobile apps engineered for Android and iOS devices." },
    { title: "Search Engine Optimization", icon: Search, desc: "Technical SEO audits, speed optimizations, and keyword strategies." },
    { title: "Long-Term Website Support", icon: ShieldCheck, desc: "Ongoing maintenance, bug fixing, updates, and 24/7 uptime monitoring." },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden bg-surface-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            About Me
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Turning Ideas Into <span className="gradient-text-accent">Digital Experiences</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            I am a full-stack developer, mobile solutions builder, and technical SEO specialist dedicated to transforming ambitious ideas into secure, high-conversion digital realities.
          </p>
        </div>

        {/* Narrative & Focus Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          {/* Left: Detailed Story */}
          <div className="lg:col-span-7 space-y-6 text-slate-300 text-base leading-relaxed">
            <div className="p-6 rounded-2xl bg-surface-100/60 border border-white/[0.08] backdrop-blur-md">
              <h3 className="text-xl font-bold text-white mb-3">
                Crafting High-Performance Products for Growth
              </h3>
              <p className="mb-4">
                In today&apos;s digital-first market, a great website or mobile app must do more than look attractive—it needs to load instantly, rank competitively on search engines, and convert visitors into loyal customers.
              </p>
              <p>
                As a versatile developer and digital solutions partner, I specialize in the complete software development lifecycle: from drafting intuitive UI/UX architectures to engineering full-stack web platforms, publishing cross-platform mobile apps, and running continuous technical SEO optimization and monthly maintenance.
              </p>
            </div>

            {/* Editable Stats Placeholders (Strictly complying with prompt instructions) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {siteConfig.developer.statsPlaceholders.map((stat, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-surface-100/50 border border-white/[0.06] text-center hover:border-blue-500/30 transition-colors"
                >
                  <div className="text-2xl sm:text-3xl font-extrabold gradient-text-accent mb-1">
                    {stat.value}
                  </div>
                  <div className="text-xs font-semibold text-white mb-0.5">{stat.label}</div>
                  <div className="text-[10px] text-slate-400">{stat.sub}</div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition-all duration-200 shadow-lg shadow-blue-600/25 hover:shadow-blue-500/35 hover:-translate-y-0.5"
              >
                <span>Let&apos;s Discuss Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right: Key Pillars */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-3.5 p-4 rounded-xl bg-surface-100/40 border border-white/[0.06] hover:border-white/[0.12] hover:bg-surface-100/70 transition-all duration-200"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-0.5 flex items-center gap-1.5">
                      <span>{item.title}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    </h4>
                    <p className="text-xs text-slate-400 leading-normal">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
