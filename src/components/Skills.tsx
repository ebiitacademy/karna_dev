"use client";

import React from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Code2, Server, Database, Wrench } from "lucide-react";

const groups = [
  {
    name: "Frontend",
    description: "Reactive, accessible interfaces",
    icon: Code2,
    skills: siteConfig.skills.frontend,
    accent: "text-blue-600 border-blue-200 bg-blue-50",
  },
  {
    name: "Backend",
    description: "Scalable APIs & server logic",
    icon: Server,
    skills: siteConfig.skills.backend,
    accent: "text-indigo-600 border-indigo-200 bg-indigo-50",
  },
  {
    name: "Database",
    description: "Relational & NoSQL engines",
    icon: Database,
    skills: siteConfig.skills.database,
    accent: "text-emerald-600 border-emerald-200 bg-emerald-50",
  },
  {
    name: "Tooling & Cloud",
    description: "CI/CD, Git & edge deployment",
    icon: Wrench,
    skills: siteConfig.skills.tools,
    accent: "text-violet-600 border-violet-200 bg-violet-50",
  },
];

export function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-violet-600 mb-3">
              04 / Tech Stack
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
              Technologies I <span className="gradient-text-accent">ship with.</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md leading-relaxed">
            A modern, battle-tested stack chosen for type safety, maintainability, and fast
            execution.
          </p>
        </motion.div>

        {/* 4 Clean Stack Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {groups.map((group, idx) => {
            const GroupIcon = group.icon;
            return (
              <motion.div
                key={group.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="rounded-2xl bg-slate-50/70 border border-slate-200/90 p-6 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-5">
                    <div
                      className={`w-10 h-10 rounded-xl border flex items-center justify-center ${group.accent}`}
                    >
                      <GroupIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{group.name}</h3>
                      <p className="text-xs text-slate-500">{group.description}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-700 text-xs font-mono text-slate-700 transition-colors"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
