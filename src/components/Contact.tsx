"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  Mail,
  MessageCircle,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
  ArrowUpRight,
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

  useEffect(() => {
    const planMap: Record<string, { service: string; budget: string }> = {
      "Website Development": {
        service: "Web Development",
        budget: "₹12,000 - ₹25,000",
      },
      "Business Website": {
        service: "Web Development",
        budget: "₹25,000 - ₹50,000",
      },
      "Custom Web Application": {
        service: "Full-Stack Custom Project",
        budget: "₹50,000 - ₹75,000",
      },
      "Mobile App Development": {
        service: "Mobile App Development",
        budget: "₹75,000+",
      },
      "SEO Services": {
        service: "SEO Optimization",
        budget: "₹2,500 - ₹8,000/mo",
      },
      "Website Maintenance": {
        service: "Website Maintenance",
        budget: "₹2,500 - ₹8,000/mo",
      },
    };

    const handlePlanSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ planName?: string }>;
      const planName = customEvent.detail?.planName;
      if (!planName || !planMap[planName]) return;

      const mapped = planMap[planName];
      setFormData((prev) => ({
        ...prev,
        service: mapped.service,
        budget: mapped.budget,
      }));
    };

    window.addEventListener("select-pricing-plan", handlePlanSelect);
    return () => window.removeEventListener("select-pricing-plan", handlePlanSelect);
  }, []);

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

  const waText = encodeURIComponent(
    `Hello ${siteConfig.developer.name}, I am interested in discussing a project for ${formData.service || "Web/Mobile Development"}.`
  );
  const waUrl = `https://wa.me/${siteConfig.developer.whatsapp.replace(/[^0-9]/g, "")}?text=${waText}`;

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <div className="text-xs font-mono uppercase tracking-widest text-blue-600 mb-3">
            08 / Contact
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight mb-3">
            Have a project <span className="gradient-text-accent">in mind?</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Share your goals and timeline, or reach out directly for a quick conversation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-7 sm:p-8 rounded-2xl bg-white border border-slate-200/90 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Direct channels</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-6">
                Prefer a direct chat? Message on WhatsApp or send an email to discuss scope,
                timelines, and estimates.
              </p>

              <div className="space-y-3.5">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 hover:border-emerald-400 hover:bg-emerald-50 transition-all group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-emerald-700 font-medium">WhatsApp</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-100 text-[10px] font-mono font-medium text-emerald-800">
                          Preferred
                        </span>
                      </div>
                      <div className="text-sm font-semibold text-slate-900">
                        {siteConfig.developer.whatsappDisplay}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-emerald-600 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={`mailto:${siteConfig.developer.email}`}
                  className="flex items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 transition-all group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs text-slate-500">Email</div>
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {siteConfig.developer.email}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 shrink-0 transition-colors" />
                </a>
              </div>

              <div className="mt-7 pt-6 border-t border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                  <span>Replies within 12–24 hours</span>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={siteConfig.developer.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors"
                    aria-label="GitHub Profile"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.developer.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-lg bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 hover:border-slate-300 transition-colors"
                    aria-label="LinkedIn Profile"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Project Brief Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-white border border-slate-200/90 p-7 sm:p-8 shadow-lg shadow-slate-200/60">
              <h3 className="text-xl font-bold text-slate-900 mb-1.5">Send a project brief</h3>
              <p className="text-sm text-slate-600 mb-6">
                Fill in the details below to receive a tailored timeline and quote.
              </p>

              {status === "success" && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Message Sent Successfully</div>
                    <div>{serverMessage}</div>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold">Submission Issue</div>
                    <div>{serverMessage}</div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-mono text-slate-600 uppercase tracking-wider mb-1.5"
                    >
                      Your Name <span className="text-rose-500">*</span>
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
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:bg-white transition-colors ${
                        errors.name ? "border-rose-500" : "border-slate-200 focus:border-blue-500"
                      }`}
                    />
                    {errors.name && <p className="text-xs text-rose-600 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-mono text-slate-600 uppercase tracking-wider mb-1.5"
                    >
                      Email Address <span className="text-rose-500">*</span>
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
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:bg-white transition-colors ${
                        errors.email
                          ? "border-rose-500"
                          : "border-slate-200 focus:border-blue-500"
                      }`}
                    />
                    {errors.email && <p className="text-xs text-rose-600 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs font-mono text-slate-600 uppercase tracking-wider mb-1.5"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:bg-white focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="service"
                      className="block text-xs font-mono text-slate-600 uppercase tracking-wider mb-1.5"
                    >
                      Service Required
                    </label>
                    <select
                      id="service"
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:bg-white focus:border-blue-500 transition-colors"
                    >
                      <option value="Web Development">Web Development</option>
                      <option value="Mobile App Development">Mobile App Development</option>
                      <option value="SEO Optimization">SEO Optimization</option>
                      <option value="Website Maintenance">Website Maintenance</option>
                      <option value="Full-Stack Custom Project">Full-Stack Custom Project</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-xs font-mono text-slate-600 uppercase tracking-wider mb-1.5"
                  >
                    Estimated Budget (INR)
                  </label>
                  <select
                    id="budget"
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-sm focus:outline-none focus:bg-white focus:border-blue-500 transition-colors"
                  >
                    <option value="₹12,000 - ₹25,000">
                      ₹12,000 - ₹25,000 (Website Development)
                    </option>
                    <option value="₹25,000 - ₹50,000">
                      ₹25,000 - ₹50,000 (Business Website &amp; SEO)
                    </option>
                    <option value="₹50,000 - ₹75,000">
                      ₹50,000 - ₹75,000 (Custom Web App)
                    </option>
                    <option value="₹75,000+">
                      ₹75,000+ (Mobile App / Enterprise Solution)
                    </option>
                    <option value="₹2,500 - ₹8,000/mo">
                      ₹2,500 - ₹8,000 / month (Maintenance &amp; SEO Retainer)
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="description"
                    className="block text-xs font-mono text-slate-600 uppercase tracking-wider mb-1.5"
                  >
                    Project Description <span className="text-rose-500">*</span>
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
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-slate-900 text-sm placeholder-slate-400 focus:outline-none focus:bg-white transition-colors ${
                      errors.description
                        ? "border-rose-500"
                        : "border-slate-200 focus:border-blue-500"
                    }`}
                  />
                  {errors.description && (
                    <p className="text-xs text-rose-600 mt-1">{errors.description}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 hover:from-blue-500 hover:to-violet-500 rounded-xl shadow-lg shadow-blue-600/20 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Project Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
