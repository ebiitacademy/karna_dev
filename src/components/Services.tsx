"use client";

import React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  Globe,
  Smartphone,
  TrendingUp,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Smartphone,
  TrendingUp,
  ShieldCheck,
};

export function Services() {
  return (
    <section id="services" className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="max-w-2xl">
            <div className="text-xs font-mono uppercase tracking-widest text-indigo-600 mb-3">
              02 / Services
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
              What I can build <span className="gradient-text-accent">for you.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            Full-cycle engineering, mobile products, technical SEO, and ongoing maintenance tailored
            to your roadmap.
          </p>
        </motion.div>

        {/* 2x2 Bento Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteConfig.services.map((service, index) => {
            const Icon = iconMap[service.iconName] || Globe;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group relative rounded-2xl bg-slate-50/70 border border-slate-200/90 p-7 sm:p-8 hover:bg-white hover:border-blue-300 hover:shadow-lg hover:shadow-slate-200/60 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 px-2.5 py-1 rounded-md bg-white border border-slate-200">
                      0{index + 1} · {service.badge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2.5 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                    {service.fullDesc}
                  </p>

                  {/* Clean Feature Chips */}
                  <div className="flex flex-wrap gap-2 mb-7">
                    {service.features.map((feature, fIndex) => (
                      <span
                        key={fIndex}
                        className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs text-slate-700"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-slate-200/80 flex items-center justify-between">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-800 hover:text-blue-600 transition-colors"
                  >
                    <span>Start a {service.title.toLowerCase()} project</span>
                    <ArrowUpRight className="w-4 h-4 text-blue-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
