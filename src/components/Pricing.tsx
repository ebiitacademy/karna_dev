"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import {
  Check,
  Sparkles,
  ArrowRight,
  ShieldAlert,
  HelpCircle,
  Zap,
} from "lucide-react";

export function Pricing() {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden bg-surface-50/30">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-1/4 w-[35rem] h-[35rem] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/4 w-[35rem] h-[35rem] bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>Investment Plans</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Transparent <span className="gradient-text-accent">Pricing</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Flexible solutions for businesses of every size.
          </p>
        </div>

        {/* 6 Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {siteConfig.pricing.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 ${
                plan.isPopular
                  ? "bg-gradient-to-b from-surface-100 via-surface-100/90 to-surface-200/90 border-2 border-blue-500/50 shadow-2xl shadow-blue-500/20 scale-[1.02] z-20"
                  : "bg-surface-100/70 border border-white/[0.08] hover:border-white/[0.2] hover:bg-surface-100/90 shadow-xl"
              }`}
            >
              {/* Popular Badge */}
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 text-[11px] font-bold text-white uppercase tracking-wider shadow-md shadow-blue-600/30 border border-white/20 flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-cyan-300" />
                  <span>Most Popular Choice</span>
                </div>
              )}

              <div>
                {/* Header: Name & Monthly pill */}
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                  {plan.isMonthly && (
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-500/30">
                      Recurring Monthly
                    </span>
                  )}
                </div>

                <p className="text-xs text-slate-400 min-h-[34px] mb-5 leading-relaxed">
                  {plan.description}
                </p>

                {/* Price Display */}
                <div className="mb-6 pb-6 border-b border-white/[0.08]">
                  <div className="text-xs text-slate-400 font-medium mb-1">Starting at</div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-sm font-semibold text-slate-400">{plan.period}</span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">INR (Indian Rupees)</div>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  <div className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    What&apos;s Included:
                  </div>
                  {plan.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                      <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Get a Quote Action CTA */}
              <div>
                <a
                  href={`#contact?plan=${encodeURIComponent(plan.name)}`}
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    plan.isPopular
                      ? "bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 text-white shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-0.5"
                      : "bg-surface-200/80 hover:bg-surface-300 text-slate-200 hover:text-white border border-white/10"
                  }`}
                >
                  <span>Get a Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Pricing Disclaimer Note (Required by prompt) */}
        <div className="max-w-2xl mx-auto p-4 rounded-xl bg-surface-100/60 border border-white/[0.08] text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <HelpCircle className="w-4 h-4 text-blue-400 shrink-0" />
          <span>{siteConfig.pricingDisclaimer}</span>
        </div>
      </div>
    </section>
  );
}
