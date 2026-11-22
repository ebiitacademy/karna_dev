"use client";

import React, { useState } from "react";
import Image from "next/image";
import { siteConfig, Project } from "@/config/site";
import {
  ExternalLink,
  Layers,
  Sparkles,
  CheckCircle2,
  Globe,
  Tag,
} from "lucide-react";

export function Portfolio() {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filterTabs = [
    { id: "all", label: "All Projects" },
    { id: "web-apps", label: "Web Applications" },
    { id: "websites", label: "Websites" },
    { id: "saas-platforms", label: "SaaS / Platforms" },
  ];

  const filteredProjects = siteConfig.projects.filter((project) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "web-apps") return project.filterCategory === "web-apps";
    if (activeFilter === "websites") return project.filterCategory === "websites";
    if (activeFilter === "saas-platforms") return project.filterCategory === "saas-platforms";
    return true;
  });

  return (
    <section id="portfolio" className="py-24 relative overflow-hidden bg-surface-50/40">
      {/* Background glow highlights */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Featured Case Studies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            My <span className="gradient-text-accent">Recent Work</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Real Projects. Practical Solutions. Measurable Experiences.
          </p>
        </div>

        {/* Functional Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white border-transparent shadow-lg shadow-blue-600/25 scale-105"
                    : "bg-surface-100/60 text-slate-300 border-white/[0.08] hover:bg-surface-200 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 2-Column Responsive Portfolio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-2xl bg-surface-100/80 border border-white/[0.08] overflow-hidden hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Laptop Browser Mockup Frame */}
                <div className="bg-[#090d16] border-b border-white/[0.08] px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-rose-500/70 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/70 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/70 inline-block" />
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-surface-200/60 border border-white/[0.06] text-[11px] text-slate-400 font-mono max-w-[240px] sm:max-w-xs truncate">
                    <span className="text-emerald-400">🔒</span>
                    <span className="truncate">{project.url.replace(/^https?:\/\//, "")}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="hidden sm:inline font-mono">LIVE</span>
                  </div>
                </div>

                {/* Actual Website Screenshot Container */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-200/40">
                  <Image
                    src={project.image}
                    alt={`${project.title} screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    priority={project.id === "leadsgen" || project.id === "aceshire"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-transparent opacity-60" />

                  {/* Category Pill Tag Overlay */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/20 text-xs font-medium text-cyan-300">
                      <Tag className="w-3 h-3" />
                      <span>{project.category}</span>
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6 sm:p-8">
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Verified Technologies Badges */}
                  <div className="mb-6">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">
                      Verified Technologies Used:
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-surface-200/90 text-blue-300 border border-blue-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features Supported by the Website */}
                  <div className="pt-4 border-t border-white/[0.08] mb-6">
                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                      Key Highlights & Architecture:
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-center gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Bottom Actions Bar */}
              <div className="px-6 sm:px-8 pb-6 sm:pb-8 pt-0">
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-xl bg-blue-600/20 hover:bg-blue-600 border border-blue-500/30 hover:border-blue-500 text-white font-semibold text-sm transition-all duration-200 shadow-md group-hover:shadow-blue-500/20"
                >
                  <Globe className="w-4 h-4 text-cyan-300" />
                  <span>Live Preview</span>
                  <ExternalLink className="w-4 h-4 text-slate-300" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
