"use client";

import React, { useState } from "react";
import { siteConfig } from "@/config/site";
import {
  Mail,
  Phone,
  MessageCircle,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
  Sparkles,
} from "lucide-react";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "Web Development",
    budget: "₹25,000 - ₹50,000",
    description: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = "Please enter your full name (minimum 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = "Please enter a valid email address.";
    }
    if (!formData.description.trim() || formData.description.trim().length < 10) {
      errs.description = "Please describe your project goals (at least 10 characters).";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setServerMessage(data.message || "Thank you! Your project inquiry has been sent.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "Web Development",
          budget: "₹25,000 - ₹50,000",
          description: "",
        });
      } else {
        setStatus("error");
        setServerMessage(data.error || "Failed to submit. Please try reaching out directly.");
      }
    } catch {
      setStatus("error");
      setServerMessage("Network error occurred. Please try WhatsApp or email instead.");
    }
  };

  // Pre-filled WhatsApp link
  const waText = encodeURIComponent(
    `Hello ${siteConfig.developer.name}, I am interested in discussing a project for ${formData.service || "Web/Mobile Development"}.`
  );
  const waUrl = `https://wa.me/${siteConfig.developer.whatsapp.replace(/[^0-9]/g, "")}?text=${waText}`;

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-surface-50/50">
      {/* Background ambient orbs */}
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Start a Project</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Have a Project <span className="gradient-text-accent">in Mind?</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Let&apos;s discuss your ideas and build something amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contacts & Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-2xl bg-surface-100/70 border border-white/[0.08] backdrop-blur-xl">
              <h3 className="text-xl font-bold text-white mb-3">
                Let&apos;s Connect Directly
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-6">
                Prefer an immediate conversation? Reach out directly via WhatsApp or email to discuss timelines, specifications, and custom quotations.
              </p>

              <div className="space-y-4">
                {/* WhatsApp Direct CTA */}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/30 hover:border-emerald-500/60 hover:bg-emerald-950/50 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-medium text-emerald-300">Quick Chat on WhatsApp</div>
                    <div className="text-sm font-bold text-white">{siteConfig.developer.whatsappDisplay}</div>
                  </div>
                </a>

                {/* Email Direct */}
                <a
                  href={`mailto:${siteConfig.developer.email}`}
                  className="flex items-center gap-4 p-4 rounded-xl bg-surface-200/40 border border-white/[0.06] hover:border-blue-500/30 hover:bg-surface-200/70 transition-all duration-200 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <div className="text-xs font-medium text-slate-400">Direct Email</div>
                    <div className="text-sm font-bold text-white truncate">{siteConfig.developer.email}</div>
                  </div>
                </a>
              </div>

              {/* Social Profiles Placeholders */}
              <div className="mt-8 pt-6 border-t border-white/[0.08]">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  Professional Profiles:
                </div>
                <div className="flex items-center gap-3">
                  <a
                    href={siteConfig.developer.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-surface-200/60 border border-white/[0.08] text-slate-300 hover:text-white hover:border-white/20 transition-all"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={siteConfig.developer.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-surface-200/60 border border-white/[0.08] text-slate-300 hover:text-white hover:border-white/20 transition-all"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* SLA Response Promise */}
              <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Typical response time: Within 12-24 hours</span>
              </div>
            </div>
          </div>

          {/* Right Column: Functional Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-surface-100/80 border border-white/[0.08] p-8 backdrop-blur-xl shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-2">
                Send Project Brief
              </h3>
              <p className="text-sm text-slate-400 mb-6">
                Fill in the details below to receive a tailored timeline and quotation.
              </p>

              {status === "success" && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 text-emerald-300 text-sm flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Message Sent Successfully!</div>
                    <div>{serverMessage}</div>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="mb-6 p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-300 text-sm flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Submission Issue</div>
                    <div>{serverMessage}</div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Your Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: "" });
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-surface-200/50 border text-white text-sm placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.name ? "border-rose-500" : "border-white/[0.08] focus:border-blue-500"
                      }`}
                    />
                    {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      placeholder="e.g. rahul@company.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      className={`w-full px-4 py-3 rounded-xl bg-surface-200/50 border text-white text-sm placeholder-slate-500 focus:outline-none transition-colors ${
                        errors.email ? "border-rose-500" : "border-white/[0.08] focus:border-blue-500"
                      }`}
                    />
                    {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
                  </div>
                </div>

                {/* Phone & Service Required Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-surface-200/50 border border-white/[0.08] text-white text-sm placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Service Required
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-surface-200/90 border border-white/[0.08] text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="Web Development">Web Development</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="SEO Optimization">SEO Optimization</option>
                      <option value="Website Maintenance">Website Maintenance</option>
                      <option value="Full-Stack Custom Project">Full-Stack Custom Project</option>
                    </select>
                  </div>
                </div>

                {/* Budget Range */}
                <div>
                  <label htmlFor="budget" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Estimated Budget Range (INR)
                  </label>
                  <select
                    id="budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-surface-200/90 border border-white/[0.08] text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="₹12,000 - ₹25,000">₹12,000 - ₹25,000 (Website Development)</option>
                    <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000 (Business Website & SEO)</option>
                    <option value="₹50,000 - ₹75,000">₹50,000 - ₹75,000 (Custom Web App)</option>
                    <option value="₹75,000+">₹75,000+ (Mobile App / Enterprise Solution)</option>
                    <option value="₹2,500 - ₹8,000/mo">₹2,500 - ₹8,000 / month (Maintenance & SEO Retainer)</option>
                  </select>
                </div>

                {/* Project Description */}
                <div>
                  <label htmlFor="description" className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Project Description <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    placeholder="Tell me about your product, desired features, goals, or existing links..."
                    value={formData.description}
                    onChange={(e) => {
                      setFormData({ ...formData, description: e.target.value });
                      if (errors.description) setErrors({ ...errors, description: "" });
                    }}
                    className={`w-full px-4 py-3 rounded-xl bg-surface-200/50 border text-white text-sm placeholder-slate-500 focus:outline-none transition-colors ${
                      errors.description ? "border-rose-500" : "border-white/[0.08] focus:border-blue-500"
                    }`}
                  />
                  {errors.description && <p className="text-xs text-rose-400 mt-1">{errors.description}</p>}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-xl shadow-xl shadow-blue-600/30 hover:shadow-blue-500/40 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed border border-white/10"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending Your Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Project Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
