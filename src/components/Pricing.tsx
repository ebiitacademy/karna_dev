"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/config/site";
import { Check, ArrowRight, HelpCircle, Sparkles } from "lucide-react";

type PricingFilter = "all" | "one-time" | "monthly";

export function Pricing() {
  const [filter, setFilter] = useState<PricingFilter>("all");

  const filteredPlans = siteConfig.pricing.filter((plan) => {
    if (filter === "one-time") return !plan.isMonthly;
    if (filter === "monthly") return Boolean(plan.isMonthly);
    return true;
  });

  const tabs: { id: PricingFilter; label: string }[] = [
    { id: "all", label: "All Plans" },
    { id: "one-time", label: "One-Time Builds" },
    { id: "monthly", label: "Monthly Retainers" },
  ];

  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-slate-50/70 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header + Sliding Filter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-blue-600 mb-3">
              05 / Pricing
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight">
              Transparent <span className="gradient-text-accent">engagement plans.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-white border border-slate-200 shadow-sm w-fit">
            {tabs.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`relative px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors ${
                    isActive ? "text-white" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="pricing-filter-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Pricing Cards Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <AnimatePresence mode="popLayout">
            {filteredPlans.map((plan) => (
              <motion.div
                layout
                key={plan.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className={`relative rounded-2xl p-7 flex flex-col justify-between transition-all ${
                  plan.isPopular
                    ? "bg-white border-2 border-blue-500 shadow-xl shadow-blue-500/10"
                    : "bg-white border border-slate-200/90 shadow-sm hover:shadow-md hover:border-slate-300"
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-[10px] font-mono font-semibold text-white uppercase tracking-wider shadow-sm flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-cyan-200" />
                    <span>Popular</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-slate-900">{plan.name}</h3>
                    {plan.isMonthly && (
                      <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-violet-50 text-violet-700 border border-violet-200">
                        Monthly
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 min-h-[38px] mb-5 leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="mb-6 pb-5 border-b border-slate-200">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1">
                      Starting from
                    </div>
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                        {plan.price}
                      </span>
                      {plan.period && (
                        <span className="text-sm font-medium text-slate-500">{plan.period}</span>
                      )}
                    </div>
                  </div>

                  <ul className="space-y-2.5 mb-8">
                    {plan.features.map((feature, fIndex) => (
                      <li
                        key={fIndex}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700"
                      >
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    window.dispatchEvent(
                      new CustomEvent("select-pricing-plan", {
                        detail: { planName: plan.name },
                      })
                    );
                    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    plan.isPopular
                      ? "bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-md shadow-blue-600/20"
                      : "bg-slate-900 hover:bg-blue-600 text-white"
                  }`}
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="max-w-2xl mx-auto px-4 py-3 rounded-xl bg-white border border-slate-200 text-center text-xs text-slate-600 flex items-center justify-center gap-2 shadow-sm">
          <HelpCircle className="w-4 h-4 text-blue-600 shrink-0" />
          <span>{siteConfig.pricingDisclaimer}</span>
        </div>
      </div>
    </section>
  );
}
