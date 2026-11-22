"use client";

import React, { useState, useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";
import {
  ArrowRight,
  Code2,
  TrendingUp,
  Zap,
  CheckCircle2,
  Sparkles,
  Smartphone,
  Globe,
  Terminal,
  Activity,
  Layers,
  Copy,
  Check,
  Search,
  ShieldCheck,
  Cpu,
} from "lucide-react";

export function Hero() {
  const [activeTab, setActiveTab] = useState<"web" | "mobile" | "seo" | "code">("web");
  const [copied, setCopied] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cardTilt, setCardTilt] = useState({ rx: 0, ry: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Dynamic particle canvas effect (Scrolltide & Thinking Gods style)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Particle nodes
    const particleCount = 28;
    const particles = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.5 + 0.8,
      alpha: Math.random() * 0.4 + 0.2,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 110) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.12 * (1 - dist / 110)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      // Draw and update particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(129, 140, 248, ${p.alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // 3D perspective tilt on cursor movement
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePos({ x, y });

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rx = ((y - centerY) / centerY) * -5; // tilt max 5 deg
    const ry = ((x - centerX) / centerX) * 5;
    setCardTilt({ rx, ry });
  };

  const handleMouseLeave = () => {
    setCardTilt({ rx: 0, ry: 0 });
  };

  const handleCopyCode = () => {
    const code = `import { Developer } from "@/portfolio";\n\nconst dev = new Developer({\n  name: "${siteConfig.developer.name}",\n  stack: ["Next.js 14", "React", "TypeScript", "Tailwind"],\n  capabilities: ["Web", "Mobile", "SEO", "Maintenance"],\n  availability: "AVAILABLE_FOR_PROJECTS",\n});\n\nawait dev.buildYourDigitalProduct();`;
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[94vh] pt-32 pb-20 md:pt-40 md:pb-28 flex items-center overflow-hidden bg-grid-pattern"
    >
      {/* Background Animated Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80"
      />

      {/* Dynamic Cursor Spotlight Radial Glow */}
      <div
        className="absolute pointer-events-none transition-opacity duration-300 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-25"
        style={{
          left: mousePos.x || "50%",
          top: mousePos.y || "40%",
          background: "radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, rgba(59, 130, 246, 0.15) 30%, transparent 70%)",
        }}
      />

      {/* Atmospheric Background Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl animate-aurora pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[32rem] h-[32rem] bg-violet-600/15 rounded-full blur-3xl animate-aurora pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Copy & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Indicator & Shimmer Tag */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/50 border border-emerald-500/40 text-emerald-300 text-xs font-medium shadow-sm shadow-emerald-950/40 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>{siteConfig.developer.availability}</span>
              </div>

              <div className="relative inline-flex p-[1px] rounded-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-indigo-500 to-violet-500 animate-border-shimmer rounded-full" />
                <div className="relative px-3.5 py-1 rounded-full bg-[#070b14]/90 text-[11px] font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-cyan-300 animate-pulse" />
                  <span>FULL-STACK DEVELOPER & DIGITAL SOLUTIONS EXPERT</span>
                </div>
              </div>
            </div>

            {/* Main H1 */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] mb-6">
              Building Powerful{" "}
              <span className="gradient-text-accent">Websites & Mobile Apps</span>{" "}
              That Grow Your Business
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mb-8">
              {siteConfig.developer.heroDescription}
            </p>

            {/* CTA Group */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto mb-10">
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 rounded-xl hover:from-blue-500 hover:to-violet-500 shadow-xl shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 border border-white/15"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-slate-200 bg-surface-100/80 hover:bg-surface-200 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-200 hover:text-white"
              >
                <Layers className="w-4 h-4 text-blue-400" />
                <span>Explore My Work</span>
              </a>
            </div>

            {/* Trust highlights under Hero */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full pt-6 border-t border-white/[0.08]">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Modern Clean Code</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                <span>100% Mobile Responsive</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-violet-400 shrink-0" />
                <span>Technical SEO Ready</span>
              </div>
            </div>
          </div>

          {/* Right Column: Animated Interactive Template Showcase */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center perspective-1000">
            <div
              ref={containerRef}
              style={{
                transform: `rotateX(${cardTilt.rx}deg) rotateY(${cardTilt.ry}deg)`,
                transition: "transform 0.15s ease-out",
              }}
              className="relative w-full max-w-lg preserve-3d"
            >
              {/* Outer Glow Halo */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-500/20 via-indigo-500/20 to-violet-500/20 rounded-3xl blur-xl opacity-80" />

              {/* Main Interactive Showcase Window */}
              <div className="relative rounded-2xl bg-[#090d16]/95 border border-white/[0.12] shadow-2xl backdrop-blur-xl overflow-hidden">
                {/* Browser Top Bar & Interactive View Switcher Tabs */}
                <div className="px-4 py-3 bg-[#0B0F19] border-b border-white/[0.08] flex flex-col gap-2.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                      <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 bg-surface-200/80 rounded-md border border-white/[0.06] text-[11px] text-slate-400 font-mono">
                      <span className="text-emerald-400">🔒</span>
                      <span>https://digital-solutions.dev</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[10px] text-slate-400 font-mono">ACTIVE</span>
                    </div>
                  </div>

                  {/* Interactive Template Selector (Thinking Gods / Scrolltide Tab Bar) */}
                  <div className="flex items-center justify-between gap-1 bg-surface-200/50 p-1 rounded-xl border border-white/[0.06] overflow-x-auto text-[11px] font-medium">
                    <button
                      onClick={() => setActiveTab("web")}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all ${
                        activeTab === "web"
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                          : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
                      }`}
                    >
                      <Globe className="w-3 h-3" />
                      <span>Web App</span>
                    </button>
                    <button
                      onClick={() => setActiveTab("mobile")}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all ${
                        activeTab === "mobile"
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                          : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
                      }`}
                    >
                      <Smartphone className="w-3 h-3" />
                      <span>Mobile</span>
                    </button>
                    <button
                      onClick={() => setActiveTab("seo")}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all ${
                        activeTab === "seo"
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                          : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
                      }`}
                    >
                      <TrendingUp className="w-3 h-3" />
                      <span>SEO</span>
                    </button>
                    <button
                      onClick={() => setActiveTab("code")}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all ${
                        activeTab === "code"
                          ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                          : "text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]"
                      }`}
                    >
                      <Terminal className="w-3 h-3" />
                      <span>Code</span>
                    </button>
                  </div>
                </div>

                {/* Animated Template Content Panes */}
                <div className="p-5 min-h-[310px] bg-gradient-to-b from-surface-100/90 to-[#050811] flex flex-col justify-between">
                  {/* TAB 1: WEB APPLICATION DASHBOARD */}
                  {activeTab === "web" && (
                    <div className="space-y-4 animate-in fade-in duration-300">
                      <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-blue-600/30 border border-blue-500/40 flex items-center justify-center text-blue-400">
                            <Code2 className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-slate-200">SaaS Metrics Dashboard</div>
                            <div className="text-[10px] text-slate-400">Next.js 14 • High Availability</div>
                          </div>
                        </div>
                        <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[10px] text-emerald-400 font-mono">
                          <span>Online 99.98%</span>
                        </div>
                      </div>

                      {/* 3 Metrics Cards */}
                      <div className="grid grid-cols-3 gap-2.5">
                        <div className="p-2.5 rounded-xl bg-surface-200/60 border border-white/[0.06]">
                          <div className="text-[10px] text-slate-400">Lighthouse</div>
                          <div className="text-base font-bold text-emerald-400">100/100</div>
                          <div className="text-[9px] text-emerald-500/90 font-medium">Core Web Vitals</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-surface-200/60 border border-white/[0.06]">
                          <div className="text-[10px] text-slate-400">Traffic (MoM)</div>
                          <div className="text-base font-bold text-cyan-400">+148%</div>
                          <div className="text-[9px] text-cyan-500/90 font-medium">SEO Optimized</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-surface-200/60 border border-white/[0.06]">
                          <div className="text-[10px] text-slate-400">Avg Latency</div>
                          <div className="text-base font-bold text-violet-400">28ms</div>
                          <div className="text-[9px] text-violet-400/90 font-medium">Global Edge</div>
                        </div>
                      </div>

                      {/* Interactive Visual Bar Chart */}
                      <div className="p-3 rounded-xl bg-surface-200/40 border border-white/[0.06]">
                        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                          <span className="flex items-center gap-1.5 font-medium text-slate-300">
                            <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                            Organic Conversion Pulse
                          </span>
                          <span className="text-emerald-400 font-mono text-[10px]">Optimal ↑</span>
                        </div>
                        <div className="h-14 flex items-end gap-1.5 pt-2">
                          {[35, 45, 40, 60, 55, 75, 70, 85, 92, 100].map((val, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                              <div
                                className="w-full rounded-t-sm bg-gradient-to-t from-blue-600 via-indigo-500 to-cyan-400 opacity-80 hover:opacity-100 transition-opacity"
                                style={{ height: `${val}%` }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: MOBILE APP INTERFACE */}
                  {activeTab === "mobile" && (
                    <div className="space-y-3 animate-in fade-in duration-300">
                      <div className="w-full max-w-[280px] mx-auto p-3.5 rounded-2xl bg-surface-200/70 border border-white/[0.08] shadow-lg">
                        <div className="w-12 h-1 bg-slate-700 rounded-full mx-auto mb-3" />
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/[0.06]">
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center text-xs">
                              <Smartphone className="w-3.5 h-3.5" />
                            </div>
                            <span className="text-xs font-bold text-white">App Navigation</span>
                          </div>
                          <span className="text-[10px] font-mono text-cyan-400">iOS & Android</span>
                        </div>

                        {/* Interactive Mobile Feed item */}
                        <div className="space-y-2">
                          <div className="p-2.5 rounded-xl bg-surface-100/90 border border-white/[0.04] flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-emerald-400" />
                              <span className="text-[11px] text-slate-200 font-medium">Push Notification Sync</span>
                            </div>
                            <span className="text-[10px] text-slate-400">Active</span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-surface-100/90 border border-white/[0.04] flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-blue-400" />
                              <span className="text-[11px] text-slate-200 font-medium">Biometric Auth Ready</span>
                            </div>
                            <span className="text-[10px] text-slate-400">Verified</span>
                          </div>
                          <div className="p-2.5 rounded-xl bg-surface-100/90 border border-white/[0.04] flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className="w-2 h-2 rounded-full bg-violet-400" />
                              <span className="text-[11px] text-slate-200 font-medium">Offline Storage (SQLite)</span>
                            </div>
                            <span className="text-[10px] text-slate-400">Synced</span>
                          </div>
                        </div>

                        <div className="mt-3 pt-2 border-t border-white/[0.06] flex items-center justify-around text-slate-400 text-xs">
                          <span className="text-cyan-400 font-semibold">• Home</span>
                          <span>• Orders</span>
                          <span>• Profile</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 3: SEO OPTIMIZATION ANALYTICS */}
                  {activeTab === "seo" && (
                    <div className="space-y-3.5 animate-in fade-in duration-300">
                      <div className="p-3 rounded-xl bg-surface-200/60 border border-white/[0.06]">
                        <div className="flex items-center gap-2 mb-1.5 text-[10px] text-slate-400 font-mono">
                          <Search className="w-3 h-3 text-cyan-400" />
                          <span>Google Search Result Snippet Preview</span>
                        </div>
                        <div className="text-xs font-semibold text-blue-400 hover:underline">
                          Professional Web & Mobile App Developer | SEO Specialist
                        </div>
                        <div className="text-[11px] text-slate-400 line-clamp-2 mt-1">
                          High-performance custom web applications, cross-platform mobile apps, and technical SEO architecture engineered for organic business growth.
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5">
                        <div className="p-2.5 rounded-xl bg-surface-200/50 border border-white/[0.06]">
                          <div className="text-[10px] text-slate-400">Target Keyword Rank</div>
                          <div className="text-sm font-bold text-emerald-400 mt-0.5">Top 3 Results</div>
                          <div className="text-[9px] text-slate-500">Rich snippets enabled</div>
                        </div>
                        <div className="p-2.5 rounded-xl bg-surface-200/50 border border-white/[0.06]">
                          <div className="text-[10px] text-slate-400">Schema.org JSON-LD</div>
                          <div className="text-sm font-bold text-cyan-400 mt-0.5">Person & Org</div>
                          <div className="text-[9px] text-slate-500">Google Rich Results valid</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-emerald-300 text-xs">
                        <div className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Core Web Vitals Status</span>
                        </div>
                        <span className="font-mono font-bold text-[11px]">ALL GREEN (PASSED)</span>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: CODE TERMINAL WITH COPY */}
                  {activeTab === "code" && (
                    <div className="space-y-2 animate-in fade-in duration-300 font-mono text-[11px]">
                      <div className="flex items-center justify-between pb-2 border-b border-white/[0.08]">
                        <span className="text-slate-400 text-[10px]">portfolio.config.ts</span>
                        <button
                          onClick={handleCopyCode}
                          className="flex items-center gap-1 text-[10px] text-slate-300 hover:text-white px-2 py-0.5 rounded bg-surface-200 border border-white/[0.06]"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 text-slate-400" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="leading-relaxed text-slate-300 space-y-1 overflow-x-auto py-1">
                        <div>
                          <span className="text-violet-400">import</span> &#123; Developer &#125;{" "}
                          <span className="text-violet-400">from</span>{" "}
                          <span className="text-emerald-300">&quot;@/portfolio&quot;</span>;
                        </div>
                        <div className="text-slate-500">&#47;&#47; Initialize client project architecture</div>
                        <div>
                          <span className="text-blue-400">const</span> developer ={" "}
                          <span className="text-violet-400">new</span>{" "}
                          <span className="text-amber-300">Developer</span>(&#123;
                        </div>
                        <div className="pl-4">
                          <span className="text-slate-400">stack:</span> [
                          <span className="text-emerald-300">&quot;Next.js 14&quot;</span>,{" "}
                          <span className="text-emerald-300">&quot;React&quot;</span>,{" "}
                          <span className="text-emerald-300">&quot;TypeScript&quot;</span>],
                        </div>
                        <div className="pl-4">
                          <span className="text-slate-400">seoScore:</span>{" "}
                          <span className="text-cyan-400">100</span>,
                        </div>
                        <div className="pl-4">
                          <span className="text-slate-400">readyToDeploy:</span>{" "}
                          <span className="text-violet-400">true</span>,
                        </div>
                        <div>&#125;);</div>
                        <div className="pt-1 flex items-center gap-1 text-slate-400">
                          <span className="text-emerald-400">❯</span>
                          <span>ready for production build</span>
                          <span className="w-1.5 h-3 bg-blue-400 inline-block animate-pulse" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Bottom Verification Footer inside showcase */}
                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Cpu className="w-3.5 h-3.5 text-blue-400" />
                      <span>Production Ready Architecture</span>
                    </div>
                    <span className="font-mono text-cyan-400">SLA Guaranteed</span>
                  </div>
                </div>
              </div>

              {/* Floating Bento Micro-Badge (Top-Right) */}
              <div className="absolute -top-5 -right-3 sm:-right-6 px-3.5 py-2 rounded-xl bg-[#090d16]/95 border border-indigo-500/30 shadow-xl backdrop-blur-xl hidden sm:flex items-center gap-2 animate-float">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-xs font-semibold text-white">Next.js 14 • React • TS</span>
              </div>

              {/* Floating Bento Micro-Badge (Bottom-Left) */}
              <div className="absolute -bottom-6 -left-3 sm:-left-6 px-3.5 py-2.5 rounded-xl bg-[#090d16]/95 border border-emerald-500/30 shadow-xl backdrop-blur-xl flex items-center gap-2.5 animate-float-delayed">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] font-semibold text-white">Lighthouse Performance</div>
                  <div className="text-[10px] text-emerald-400 font-mono">100 / 100 Speed Score</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
