"use client";

import React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Compass, Layers, Code, Rocket } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Compass,
  Layers,
  Code,
  Rocket,
};

export function WorkProcess() {
  return (
    <section className="py-24 relative overflow-hidden bg-slate-50/70 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-violet-600 mb-3">
              07 / Process
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
              From idea to <span className="gradient-text-accent">launch.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            A clear four-step workflow designed for predictable milestones, clean code, and
            zero surprises.
          </p>
        </motion.div>

        {/* Connected Timeline Grid */}
        <div className="relative">
          <div className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-px bg-gradient-to-r from-blue-300 via-violet-300 to-cyan-300 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {siteConfig.process.map((stepItem, index) => {
              const Icon = iconMap[stepItem.icon] || Compass;
              return (
                <motion.div
                  key={stepItem.step}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="group relative rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 shadow-sm hover:shadow-md hover:border-violet-300 transition-all"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-10 h-10 rounded-xl bg-violet-50 border border-violet-200 flex items-center justify-center text-violet-600 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-2xl font-bold text-slate-300 group-hover:text-violet-600 transition-colors">
                      {stepItem.step}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-violet-700 transition-colors">
                    {stepItem.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {stepItem.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
