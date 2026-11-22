"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import {
  Quote,
  Star,
  Sparkles,
  MessageSquareQuote,
  HelpCircle,
} from "lucide-react";

export function Testimonials() {
  return (
    <section className="py-24 relative overflow-hidden bg-surface-50/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Client Feedback & Endorsements</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Trusted by <span className="gradient-text-accent">Ambitious Teams</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Client feedback placeholders designed for transparent authentic reviews upon project milestones.
          </p>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {siteConfig.testimonials.map((item) => (
            <div
              key={item.id}
              className="relative rounded-2xl bg-surface-100/70 border border-white/[0.08] p-8 backdrop-blur-xl flex flex-col justify-between hover:border-blue-500/30 transition-all duration-300"
            >
              <div>
                {/* Top Quote Icon & 5-Star Rating */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Quote className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Review Text */}
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic mb-6">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author & Verification Tag */}
              <div className="pt-4 border-t border-white/[0.08]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white tracking-tight">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {item.role} • {item.company}
                    </p>
                  </div>
                </div>
                <div className="mt-2 text-[10px] font-mono text-cyan-400">
                  Scope: {item.projectType}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clear Notice Indicating Editable Placeholders */}
        <div className="text-center text-xs text-slate-400 max-w-lg mx-auto flex items-center justify-center gap-2">
          <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span>Note: Testimonial content uses clear editable placeholders until genuine client reviews are provided.</span>
        </div>
      </div>
    </section>
  );
}
