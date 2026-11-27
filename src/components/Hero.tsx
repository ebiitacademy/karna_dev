"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "framer-motion";
import { siteConfig } from "@/config/site";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Code2,
  Eye,
  Github,
  Linkedin,
  Terminal,
} from "lucide-react";

const STACK_ITEMS = [
  "Next.js",
  "TypeScript",
  "React Native",
  "Node.js",
  "PostgreSQL",
  "Tailwind CSS",
];

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] },
  }),
};

export function Hero() {
  const projects = siteConfig.projects;
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"preview" | "architecture">("preview");
  const [isPaused, setIsPaused] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const currentProject = projects[activeIndex];

  // Subtle cursor spotlight on the light hero background
  const sectionRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);
  const spotlightBg = useMotionTemplate`radial-gradient(620px circle at ${mouseX}px ${mouseY}px, rgba(37, 99, 235, 0.06), rgba(124, 58, 237, 0.03) 45%, transparent 70%)`;

  // Subtle 3D perspective tilt on the product stage
  const stageRef = useRef<HTMLDivElement>(null);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 160, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 160, damping: 24 });

  useEffect(() => {
    if (isPaused || viewMode !== "preview" || projects.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % projects.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused, viewMode, projects.length]);

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-yPct * 6);
    rawRotateY.set(xPct * 6);
  };

  const handleStageMouseLeave = () => {
    setIsPaused(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.developer.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.developer.email}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      onMouseMove={handleSectionMouseMove}
      className="relative min-h-[92vh] pt-28 pb-16 md:pt-36 md:pb-24 flex items-center overflow-hidden bg-white"
    >
      {/* Masked Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern-masked pointer-events-none" />

      {/* Cursor Spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none hidden lg:block"
        style={{ background: spotlightBg }}
      />

      {/* Soft Pastel Ambient Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] bg-blue-100/70 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[28rem] h-[28rem] bg-violet-100/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Editorial Developer Intro */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Minimal Status Line */}
            <motion.div
              custom={0}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 text-xs font-mono text-slate-700 mb-7 px-3 py-1.5 rounded-full bg-slate-100/80 border border-slate-200"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>{siteConfig.developer.availability}</span>
              <span className="text-slate-300">/</span>
              <span className="text-slate-500">{siteConfig.developer.location}</span>
            </motion.div>

            {/* Editorial Headline */}
            <motion.h1
              custom={0.08}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-4xl sm:text-5xl xl:text-[3.65rem] font-bold tracking-tight text-slate-900 leading-[1.08] mb-6"
            >
              Hi, I&apos;m {siteConfig.developer.name}.
              <span className="block mt-1.5 text-slate-700 font-semibold">
                I engineer{" "}
                <span className="hero-gradient-shimmer font-bold">
                  web apps &amp; products
                </span>{" "}
                that ship.
              </span>
            </motion.h1>

            {/* Concise Bio */}
            <motion.p
              custom={0.16}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8"
            >
              Full-stack developer crafting fast, production-grade software with{" "}
              <span className="text-slate-900 font-medium">Next.js</span>,{" "}
              <span className="text-slate-900 font-medium">TypeScript</span>, and{" "}
              <span className="text-slate-900 font-medium">mobile apps</span>—from zero-to-one
              MVPs to scalable SaaS platforms.
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div
              custom={0.24}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap items-center gap-3.5 w-full sm:w-auto mb-9"
            >
              <a
                href="#portfolio"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-xl shadow-lg shadow-blue-600/20 hover:shadow-blue-500/35 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                <span>View Selected Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-medium text-slate-700 bg-white hover:bg-slate-50 rounded-xl border border-slate-200 hover:border-slate-300 shadow-sm transition-all duration-200"
              >
                <span>Get in Touch</span>
              </a>
            </motion.div>

            {/* Direct Contact & Social Row */}
            <motion.div
              custom={0.32}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="flex flex-wrap items-center gap-3 mb-9"
            >
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/70 border border-slate-200 text-xs font-mono text-slate-700 hover:text-slate-900 transition-colors"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700 font-medium">Copied email</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-500" />
                    <span>{siteConfig.developer.email}</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-1.5">
                <a
                  href={siteConfig.developer.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200/70 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                </a>
                <a
                  href={siteConfig.developer.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200/70 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

            {/* Minimal Tech Stack Line */}
            <motion.div
              custom={0.4}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="w-full pt-6 border-t border-slate-200"
            >
              <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-2.5">
                Core Stack
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {STACK_ITEMS.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Clean Interactive Product Stage */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
            style={{ perspective: 1200 }}
          >
            <motion.div
              ref={stageRef}
              onMouseMove={handleStageMouseMove}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={handleStageMouseLeave}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              className="relative w-full"
            >
              {/* Soft Studio Rim Glow */}
              <div className="absolute -inset-2 bg-gradient-to-br from-blue-200/50 via-transparent to-violet-200/50 rounded-3xl blur-2xl opacity-80 pointer-events-none" />

              <div className="relative rounded-2xl bg-white border border-slate-200/90 shadow-2xl shadow-slate-200/80 overflow-hidden">
                {/* Studio Top Bar */}
                <div className="flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 border-b border-slate-200/80">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[11px] font-mono text-slate-400 shrink-0">
                      0{activeIndex + 1}
                    </span>
                    <span className="text-slate-300 shrink-0">/</span>
                    <span className="text-xs font-mono text-slate-600 truncate">
                      {currentProject.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </span>
                  </div>

                  {/* Preview vs Architecture Switch */}
                  <div className="flex items-center gap-1 bg-slate-200/70 p-0.5 rounded-lg border border-slate-200 shrink-0">
                    <button
                      type="button"
                      onClick={() => setViewMode("preview")}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                        viewMode === "preview"
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Eye className="w-3 h-3" />
                      <span>Preview</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("architecture")}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                        viewMode === "architecture"
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      <Terminal className="w-3 h-3" />
                      <span>Spec</span>
                    </button>
                  </div>
                </div>

                {/* Main Stage Content */}
                <div className="p-4 sm:p-5 bg-white">
                  <AnimatePresence mode="wait">
                    {viewMode === "preview" ? (
                      <motion.div
                        key={`preview-${currentProject.id}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="space-y-4"
                      >
                        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 group">
                          <Image
                            src={currentProject.image}
                            alt={currentProject.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 580px"
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                            priority
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent" />

                          <a
                            href={currentProject.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/90 hover:bg-white border border-slate-200 text-[11px] font-medium text-slate-900 shadow-sm backdrop-blur-md transition-colors"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>

                          <div className="absolute bottom-3 left-3.5 right-3.5">
                            <div className="text-[11px] font-mono text-cyan-300 mb-0.5">
                              {currentProject.category}
                            </div>
                            <h2 className="text-sm sm:text-base font-semibold text-white truncate">
                              {currentProject.title}
                            </h2>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
                          {currentProject.description}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={`spec-${currentProject.id}`}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="aspect-[16/10] w-full rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5 flex flex-col justify-between overflow-y-auto"
                      >
                        <div className="space-y-4">
                          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                            <div className="flex items-center gap-2">
                              <Code2 className="w-4 h-4 text-blue-600" />
                              <span className="text-xs font-mono text-slate-800 font-medium">
                                {currentProject.id}.architecture
                              </span>
                            </div>
                            <a
                              href={currentProject.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-mono text-blue-600 hover:text-blue-700"
                            >
                              <span>open</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          </div>

                          <div>
                            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-2">
                              Key Capabilities
                            </div>
                            <ul className="space-y-1.5">
                              {currentProject.features.map((feat) => (
                                <li
                                  key={feat}
                                  className="flex items-start gap-2 text-xs text-slate-700"
                                >
                                  <span className="text-blue-600 font-mono mt-0.5">→</span>
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-slate-200">
                          <div className="flex flex-wrap gap-1.5">
                            {currentProject.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[10px] font-mono text-slate-700"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Project Selector Rail */}
                  <div className="mt-4 pt-3.5 border-t border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {projects.map((proj, idx) => {
                      const isActive = idx === activeIndex;
                      const shortName = proj.title.split("—")[0].trim();
                      return (
                        <button
                          key={proj.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          className={`relative text-left px-2.5 py-2 rounded-lg border transition-all ${
                            isActive
                              ? "bg-blue-50/80 border-blue-500/40 text-slate-900 shadow-sm"
                              : "bg-slate-50/80 border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-100"
                          }`}
                        >
                          <div className="text-[10px] font-mono text-slate-400">
                            0{idx + 1}
                          </div>
                          <div className="text-xs font-medium truncate">{shortName}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
