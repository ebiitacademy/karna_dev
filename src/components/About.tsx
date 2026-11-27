"use client";

import React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  Code,
  Smartphone,
  Search,
  ArrowRight,
  ShieldCheck,
  Zap,
  Monitor,
} from "lucide-react";

const highlights = [
  {
    title: "Custom Web Development",
    icon: Code,
    desc: "Bespoke web applications built to scale with clean architecture.",
  },
  {
    title: "Full-Stack Applications",
    icon: Zap,
    desc: "End-to-end frontend interfaces and robust backend APIs.",
  },
  {
    title: "Responsive Interfaces",
    icon: Monitor,
    desc: "Mobile-first layouts engineered for every screen size.",
  },
  {
    title: "Mobile App Solutions",
    icon: Smartphone,
    desc: "Intuitive mobile apps built for Android and iOS devices.",
  },
  {
    title: "Technical SEO",
    icon: Search,
    desc: "Core Web Vitals, schema, and search architecture built in.",
  },
  {
    title: "Long-Term Support",
    icon: ShieldCheck,
    desc: "Ongoing maintenance, updates, and reliable monitoring.",
  },
];

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50/70 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-14"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-blue-600 mb-3">
            01 / About
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-4">
            Turning ambitious ideas into{" "}
            <span className="gradient-text-accent">production software.</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            I&apos;m a full-stack developer, mobile builder, and technical SEO specialist focused on
            shipping fast, reliable digital products that drive real business growth.
          </p>
        </motion.div>

        {/* Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Narrative + Metrics Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/90 shadow-sm p-7 sm:p-9 flex flex-col justify-between"
          >
            <div className="space-y-5">
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 tracking-tight">
                Engineering with product-first precision
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                A modern website or mobile app has to do more than look polished—it needs to load
                instantly, rank competitively on search engines, and guide users smoothly to action.
              </p>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                I handle the complete product lifecycle: UI/UX architecture, full-stack web
                engineering, cross-platform mobile apps, technical SEO, and long-term maintenance.
              </p>
            </div>

            <div className="mt-8 pt-7 border-t border-slate-200 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {siteConfig.developer.statsPlaceholders.map((stat, i) => (
                  <div key={i} className="space-y-1">
                    <div className="text-2xl sm:text-3xl font-bold gradient-text-accent tracking-tight">
                      {stat.value}
                    </div>
                    <div className="text-xs font-semibold text-slate-900">{stat.label}</div>
                    <div className="text-[11px] text-slate-500">{stat.sub}</div>
                  </div>
                ))}
              </div>

              <div>
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                >
                  <span>Let&apos;s discuss your project</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right: Capability Tiles */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group flex items-start gap-3.5 p-4 rounded-xl bg-white border border-slate-200/90 hover:border-blue-300 hover:shadow-sm transition-all duration-200"
                >
                  <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-200/70 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 mb-0.5">{item.title}</h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
