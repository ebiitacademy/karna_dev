"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";

// =========================================================================
// PROJECTS ARRAY: [photoUrl, name, clientLine]
// =========================================================================
const PROJECTS: [string, string, string][] = [
  [
    "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200&auto=format&fit=crop",
    "SUN CHASER",
    "Editorial Identity for Solstice Press",
  ],
  [
    "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=1200&auto=format&fit=crop",
    "NEO ARC",
    "Spatial Installation & Wayfinding",
  ],
  [
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200&auto=format&fit=crop",
    "LIQUID MORPH",
    "Motion Identity for Tokyo Sound",
  ],
  [
    "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=1200&auto=format&fit=crop",
    "RAW CERAMICS",
    "Packaging System & Object Archive",
  ],
  [
    "https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=1200&auto=format&fit=crop",
    "CHROMA SHIFT",
    "Brand Direction for Prism Labs",
  ],
  [
    "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=1200&auto=format&fit=crop",
    "PAPERWEIGHT",
    "Monograph Design & Hardcover Edition",
  ],
  [
    "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop",
    "KINETIC FORM",
    "Exhibition Scenography 2026",
  ],
  [
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=1200&auto=format&fit=crop",
    "AURA MESH",
    "Digital Platform for Musea Foundation",
  ],
  [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
    "CIRCUIT GARDEN",
    "Generative Audio Hardware Identity",
  ],
  [
    "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1200&auto=format&fit=crop",
    "MONO SPECTRUM",
    "Type Foundry Launch & Specimen",
  ],
  [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
    "ALPINE HORIZON",
    "Environmental Branding for Valais",
  ],
  [
    "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1200&auto=format&fit=crop",
    "TERRA INCOGNITA",
    "Publication & Experimental Mapping",
  ],
];

// =========================================================================
// WEB AUDIO SYNTHESIS ENGINE (Pure synthesized sounds - 0 external audio files)
// =========================================================================
class KikoAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled: boolean = false;
  private lastStepTime: number = 0;
  private hoverPitches: number[] = [330, 660, 825, 1040];
  private hoverIndex: number = 0;
  private stepPitches: number[] = [73, 86, 103, 140, 188, 240];
  private stepIndex: number = 0;

  constructor() {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("kiko_sound_enabled");
      this.enabled = saved === "true";
    }
  }

  public init() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  public setEnabled(val: boolean) {
    this.enabled = val;
    if (typeof window !== "undefined") {
      localStorage.setItem("kiko_sound_enabled", String(val));
    }
    if (val) this.init();
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  // Hover: 45ms glassy sine blip with a quiet triangle octave, picked from 4 pitches (330, 660, 825, 1040 Hz)
  public playHover() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const pitch = this.hoverPitches[this.hoverIndex % this.hoverPitches.length];
      this.hoverIndex++;

      const osc1 = this.ctx.createOscillator();
      const gain1 = this.ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(pitch, now);
      gain1.gain.setValueAtTime(0.12, now);
      gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

      const osc2 = this.ctx.createOscillator();
      const gain2 = this.ctx.createGain();
      osc2.type = "triangle";
      osc2.frequency.setValueAtTime(pitch * 2, now);
      gain2.gain.setValueAtTime(0.035, now);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.045);

      osc1.connect(gain1);
      gain1.connect(this.ctx.destination);
      osc2.connect(gain2);
      gain2.connect(this.ctx.destination);

      osc1.start(now);
      osc1.stop(now + 0.045);
      osc2.start(now);
      osc2.stop(now + 0.045);
    } catch {
      // Audio context safety
    }
  }

  // Step: soft thump gliding down to one of 6 rising pitches (73, 86, 103, 140, 188, 240 Hz) + tiny noise click. Throttled to 45ms.
  public playStep() {
    if (!this.enabled || !this.ctx) return;
    const nowMs = performance.now();
    if (nowMs - this.lastStepTime < 45) return;
    this.lastStepTime = nowMs;

    try {
      const now = this.ctx.currentTime;
      const baseFreq = this.stepPitches[this.stepIndex % this.stepPitches.length];
      this.stepIndex++;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(baseFreq * 1.45, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.72, now + 0.075);

      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.075);

      // Noise click
      this.playNoiseClick(now, 0.008, 0.04);
    } catch {
      // Audio context safety
    }
  }

  // Click: low thump (150 -> 52 Hz) with a noise transient
  public playClick() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.exponentialRampToValueAtTime(52, now + 0.09);

      gain.gain.setValueAtTime(0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);

      this.playNoiseClick(now, 0.015, 0.08);
    } catch {
      // Audio context safety
    }
  }

  // Curtain: 0.75s band-passed noise whoosh that sweeps up then down
  public playCurtain() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      const duration = 0.75;
      const bufferSize = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.Q.value = 3.2;
      filter.frequency.setValueAtTime(240, now);
      filter.frequency.exponentialRampToValueAtTime(1850, now + duration * 0.45);
      filter.frequency.exponentialRampToValueAtTime(220, now + duration);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.01, now);
      gain.gain.linearRampToValueAtTime(0.2, now + duration * 0.4);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      noise.start(now);
      noise.stop(now + duration);
    } catch {
      // Audio context safety
    }
  }

  // Scramble: eight 8ms square-wave ticks at random high pitches
  public playScramble() {
    if (!this.enabled || !this.ctx) return;
    try {
      const now = this.ctx.currentTime;
      for (let i = 0; i < 8; i++) {
        const tickTime = now + i * 0.02;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "square";
        const randomPitch = 1200 + Math.random() * 2100;
        osc.frequency.setValueAtTime(randomPitch, tickTime);

        gain.gain.setValueAtTime(0.03, tickTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, tickTime + 0.008);

        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(tickTime);
        osc.stop(tickTime + 0.008);
      }
    } catch {
      // Audio context safety
    }
  }

  private playNoiseClick(startTime: number, duration: number, volume: number) {
    if (!this.ctx) return;
    try {
      const bufferSize = Math.floor(this.ctx.sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(volume, startTime);
      gain.gain.linearRampToValueAtTime(0.0001, startTime + duration);

      noise.connect(gain);
      gain.connect(this.ctx.destination);
      noise.start(startTime);
      noise.stop(startTime + duration);
    } catch {
      // Audio context safety
    }
  }
}

const audio = new KikoAudioEngine();

// =========================================================================
// TEXT SCRAMBLE UTILITY (0.45s settlement from left to right)
// =========================================================================
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*+-_=/?";

function useScramble(targetText: string, duration = 450, shouldTrigger = true) {
  const [displayText, setDisplayText] = useState(targetText);

  useEffect(() => {
    if (!shouldTrigger) {
      setDisplayText(targetText);
      return;
    }

    let frameId: number;
    const startTime = performance.now();
    const len = targetText.length;

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const settledCount = Math.floor(progress * len);

      let result = "";
      for (let i = 0; i < len; i++) {
        if (targetText[i] === " ") {
          result += " ";
        } else if (i < settledCount) {
          result += targetText[i];
        } else if (i <= settledCount + 3) {
          result += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        } else {
          result += " ";
        }
      }

      setDisplayText(result);

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setDisplayText(targetText);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [targetText, duration, shouldTrigger]);

  return displayText;
}

// =========================================================================
// MAIN HANG TIME HERO COMPONENT
// =========================================================================
export function Hero() {
  // Intro states: "loading" | "curtain" | "active"
  const [introState, setIntroState] = useState<"loading" | "curtain" | "active">("loading");
  const [loadProgress, setLoadProgress] = useState(0);
  const [soundActive, setSoundActive] = useState(false);
  const [curtainLifting, setCurtainLifting] = useState(false);

  // Strip metrics and interactive position
  const [stripOffset, setStripOffset] = useState(0);
  const [hoveredTileIndex, setHoveredTileIndex] = useState<number | null>(null);
  const [hoveredPos, setHoveredPos] = useState({ top: 0, left: 0, width: 0, height: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isOverStrip, setIsOverStrip] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });
  const [windowDims, setWindowDims] = useState({ width: 1440, height: 900, isMobile: false });

  // Refs for high-frequency animation loop
  const offsetRef = useRef(0);
  const momentumRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const isDraggingRef = useRef(false);
  const mouseCoordsRef = useRef({ x: -100, y: -100 });
  const lastStartIndexRef = useRef(0);
  const hoveredTileRef = useRef<number | null>(null);
  const prefersReducedMotionRef = useRef(false);

  // Sync soundActive with audio engine
  useEffect(() => {
    setSoundActive(audio.isEnabled());
  }, []);

  // Update window dimensions
  useEffect(() => {
    const updateSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setWindowDims({ width: w, height: h, isMobile: w <= 760 });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Check ?embed parameter and prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.has("embed")) {
        setIntroState("active");
      }
      prefersReducedMotionRef.current = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
    }
  }, []);

  // Expose window.slider = { next, prev, intro }
  useEffect(() => {
    if (typeof window !== "undefined") {
      (window as unknown as { slider: unknown }).slider = {
        next: () => {
          const w = getTileWidth(windowDims.width, windowDims.isMobile);
          momentumRef.current += w * 0.45;
          audio.playStep();
        },
        prev: () => {
          const w = getTileWidth(windowDims.width, windowDims.isMobile);
          momentumRef.current -= w * 0.45;
          audio.playStep();
        },
        intro: () => {
          setIntroState("loading");
          setLoadProgress(0);
          setCurtainLifting(false);
        },
      };
    }
  }, [windowDims]);

  // Intro Counter increment (000 -> 100)
  useEffect(() => {
    if (introState !== "loading") return;

    let progress = 0;
    const interval = setInterval(() => {
      progress += 2;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
      }
      setLoadProgress(progress);
    }, 28);

    return () => clearInterval(interval);
  }, [introState]);

  // Handle enter buttons
  const handleEnter = (withSound: boolean) => {
    audio.setEnabled(withSound);
    setSoundActive(withSound);
    audio.init();
    audio.playClick();
    audio.playCurtain();

    setIntroState("curtain");
    setTimeout(() => {
      setCurtainLifting(true);
      setTimeout(() => {
        setIntroState("active");
        audio.playScramble();
      }, 750);
    }, 600);
  };

  // Toggle sound from footer
  const toggleSound = () => {
    const nextVal = !soundActive;
    audio.setEnabled(nextVal);
    setSoundActive(nextVal);
    if (nextVal) {
      audio.init();
      audio.playClick();
    }
  };

  // Tile width helper
  const getTileWidth = (winW: number, isMobile: boolean) => {
    if (isMobile) return winW * 0.62;
    return Math.min(Math.max(220, winW * 0.288), 560);
  };

  // =========================================================================
  // ANIMATION & HOVER EVALUATION LOOP (Calculates hover every single frame)
  // =========================================================================
  useEffect(() => {
    if (introState !== "active") return;

    let animationFrameId: number;
    let lastTime = performance.now();

    const loop = (currentTime: number) => {
      const dt = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;

      const tileWidth = getTileWidth(windowDims.width, windowDims.isMobile);
      const isHovered = hoveredTileRef.current !== null;

      // Drift behavior: 34px/s standard; over a tile it slows to a crawl (~4px/s)
      const baseDrift = prefersReducedMotionRef.current
        ? 0
        : isHovered
        ? 4
        : 34;

      if (!isDraggingRef.current) {
        offsetRef.current += (baseDrift + momentumRef.current) * dt;
        momentumRef.current *= 0.94; // friction
      }

      const currentOffset = offsetRef.current;
      setStripOffset(currentOffset);

      // Step detection: whenever startIndex increments or decrements
      const currentStartIndex = Math.floor(currentOffset / tileWidth);
      if (currentStartIndex !== lastStartIndexRef.current) {
        lastStartIndexRef.current = currentStartIndex;
        audio.playStep();
      }

      // -------------------------------------------------------------
      // WORK OUT HOVER FROM POINTER POSITION EVERY FRAME
      // (The tiles move continuously under a still pointer)
      // -------------------------------------------------------------
      const mx = mouseCoordsRef.current.x;
      const my = mouseCoordsRef.current.y;
      const subOffset = ((currentOffset % tileWidth) + tileWidth) % tileWidth;
      const totalTiles = PROJECTS.length; // 12
      const visibleCount = Math.ceil(windowDims.width / tileWidth) + 3;

      let detectedHoverTile: number | null = null;
      let detectedPos = { top: 0, left: 0, width: tileWidth, height: 0 };
      let cursorOverStrip = false;

      if (mx >= 0 && mx <= windowDims.width && my >= 0 && my <= windowDims.height) {
        for (let slot = 0; slot < visibleCount; slot++) {
          const tileLeft = slot * tileWidth - subOffset;
          const tileRight = tileLeft + tileWidth;
          const tileCenter = tileLeft + tileWidth / 2;
          const centerRatio = Math.max(0, Math.min(1, tileCenter / windowDims.width));

          // Rising staircase: left edge 40% (or 27%) -> right edge 62% (or 44%)
          const baseHeight = windowDims.isMobile
            ? (0.27 + 0.17 * centerRatio) * windowDims.height
            : (0.4 + 0.22 * centerRatio) * windowDims.height;

          // If this slot was already hovered, add the 6vh drop
          const rawIndex =
            (((Math.floor(currentOffset / tileWidth) + slot) % totalTiles) + totalTiles) %
            totalTiles;
          const isThisHovered = hoveredTileRef.current === rawIndex;
          const tileHeight = isThisHovered
            ? baseHeight + windowDims.height * 0.06
            : baseHeight;

          if (mx >= tileLeft && mx < tileRight) {
            cursorOverStrip = my <= tileHeight + 40;
            if (my >= 0 && my <= tileHeight) {
              detectedHoverTile = rawIndex;
              detectedPos = {
                top: tileHeight,
                left: tileLeft,
                width: tileWidth,
                height: tileHeight,
              };
              break;
            }
          }
        }
      }

      setIsOverStrip(cursorOverStrip);

      // Trigger hover blip and caption scramble if newly hovered
      if (detectedHoverTile !== hoveredTileRef.current) {
        if (detectedHoverTile !== null) {
          audio.playHover();
          audio.playScramble();
        }
        hoveredTileRef.current = detectedHoverTile;
        setHoveredTileIndex(detectedHoverTile);
      }

      if (detectedHoverTile !== null) {
        setHoveredPos(detectedPos);
      }

      animationFrameId = requestAnimationFrame(loop);
    };

    animationFrameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animationFrameId);
  }, [introState, windowDims]);

  // Pointer interactions (mouse & touch)
  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    momentumRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    mouseCoordsRef.current = { x: e.clientX, y: e.clientY };
    setMousePos({ x: e.clientX, y: e.clientY });

    if (isDraggingRef.current) {
      const now = performance.now();
      const dt = Math.max((now - lastPointerTimeRef.current) / 1000, 0.001);
      const dx = lastPointerXRef.current - e.clientX;
      offsetRef.current += dx;
      momentumRef.current = dx / dt;

      lastPointerXRef.current = e.clientX;
      lastPointerTimeRef.current = now;
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  // Wheel / Trackpad scroll interaction
  const handleWheel = (e: React.WheelEvent) => {
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    momentumRef.current += delta * 0.8;
  };

  // Arrow keys navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        const w = getTileWidth(windowDims.width, windowDims.isMobile);
        momentumRef.current += w * 0.45;
        audio.playStep();
      } else if (e.key === "ArrowLeft") {
        const w = getTileWidth(windowDims.width, windowDims.isMobile);
        momentumRef.current -= w * 0.45;
        audio.playStep();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [windowDims]);

  // Scramble captions
  const currentProjectName =
    hoveredTileIndex !== null ? PROJECTS[hoveredTileIndex][1] : "";
  const currentClientLine =
    hoveredTileIndex !== null ? PROJECTS[hoveredTileIndex][2] : "";

  const scrambledProjectName = useScramble(
    currentProjectName,
    450,
    hoveredTileIndex !== null
  );
  const scrambledClientLine = useScramble(
    currentClientLine,
    450,
    hoveredTileIndex !== null
  );

  // Scrambled hero wordmarks
  const curtainScrambleWordmark = useScramble("KIKO", 500, introState === "curtain");
  const heroWordmarkScramble = useScramble("KIKO", 600, introState === "active");

  const tileWidth = getTileWidth(windowDims.width, windowDims.isMobile);
  const subOffset = ((stripOffset % tileWidth) + tileWidth) % tileWidth;
  const visibleCount = Math.ceil(windowDims.width / tileWidth) + 3;

  return (
    <section
      id="hero-hang-time"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={() => {
        handlePointerUp();
        mouseCoordsRef.current = { x: -100, y: -100 };
        setMousePos({ x: -100, y: -100 });
        hoveredTileRef.current = null;
        setHoveredTileIndex(null);
      }}
      onWheel={handleWheel}
      className="relative w-full h-screen min-h-[680px] bg-[#ecebe4] text-[#0c0c0c] overflow-hidden select-none cursor-none flex flex-col justify-between font-inter"
      style={{
        backgroundColor: "var(--kiko-bg, #ecebe4)",
        color: "var(--kiko-ink, #0c0c0c)",
      }}
    >
      {/* =====================================================================
          CUSTOM INK CURSOR / "DRAG" DISC
          ===================================================================== */}
      <div
        className="fixed pointer-events-none z-50 transition-transform duration-75 ease-out -translate-x-1/2 -translate-y-1/2 flex items-center justify-center font-archivo font-bold uppercase tracking-wider text-[11px]"
        style={{
          left: mousePos.x,
          top: mousePos.y,
          opacity: mousePos.x > 0 ? 1 : 0,
        }}
      >
        <div
          className={`rounded-full flex items-center justify-center transition-all duration-200 ${
            isOverStrip || isDragging
              ? "w-14 h-14 bg-[#0c0c0c] text-[#ecebe4] shadow-xl scale-100"
              : "w-3 h-3 bg-[#0c0c0c] text-transparent scale-100"
          }`}
        >
          {isOverStrip || isDragging ? "DRAG" : ""}
        </div>
      </div>

      {/* =====================================================================
          INTRO LOADER & CURVED BLACK CURTAIN
          ===================================================================== */}
      {introState !== "active" && (
        <div className="absolute inset-0 z-40 bg-[#ecebe4] flex flex-col justify-between p-8 sm:p-12">
          {/* Header in Loader */}
          <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest text-[#0c0c0c]">
            <span>KIKO STUDIO © 2026</span>
            <span>CREATIVE DIRECTORY</span>
          </div>

          {/* Center Wordmark & Italic Serif Subtitle */}
          <div className="flex flex-col items-center justify-center text-center my-auto">
            <h1 className="font-archivo text-7xl sm:text-9xl md:text-[14vw] font-black tracking-tighter text-[#0c0c0c] leading-none mb-2">
              KIKO
            </h1>
            <span className="font-instrument italic text-3xl sm:text-5xl md:text-6xl text-[#0c0c0c] font-normal tracking-wide -mt-2 sm:-mt-6">
              Studio
            </span>

            {/* Counter or Enter Actions */}
            <div className="mt-12">
              {loadProgress < 100 ? (
                <div className="font-archivo font-black text-4xl sm:text-6xl text-[#0c0c0c] tracking-tight">
                  {String(loadProgress).padStart(3, "0")}
                </div>
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-4 animate-in fade-in zoom-in-95 duration-300">
                  <button
                    onClick={() => handleEnter(true)}
                    className="px-6 py-3.5 rounded-full bg-[#0c0c0c] text-[#ecebe4] font-archivo font-bold text-xs uppercase tracking-wider hover:bg-[#222] transition-transform active:scale-95 shadow-md"
                  >
                    Enter with sound
                  </button>
                  <button
                    onClick={() => handleEnter(false)}
                    className="px-6 py-3.5 rounded-full bg-transparent border border-[#0c0c0c] text-[#0c0c0c] font-archivo font-bold text-xs uppercase tracking-wider hover:bg-[#0c0c0c]/10 transition-transform active:scale-95"
                  >
                    Enter in silence
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Loader Footer */}
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#0c0c0c]/60">
            <span>TOKYO / MILAN</span>
            <span>HANG TIME HERO</span>
          </div>

          {/* Black Curtain with Curved Edge */}
          {introState === "curtain" && (
            <div
              className={`absolute inset-0 bg-[#0c0c0c] z-50 flex items-center justify-center transition-all duration-700 ease-in-out ${
                curtainLifting
                  ? "-translate-y-full rounded-b-[40vw]"
                  : "translate-y-0 rounded-b-[0vw]"
              }`}
            >
              <div className="text-white font-archivo text-8xl sm:text-[16vw] font-black tracking-tighter">
                {curtainScrambleWordmark}
              </div>
            </div>
          )}
        </div>
      )}

      {/* =====================================================================
          TOP: ROW OF 12 PHOTO TILES (HANGING FROM VERY TOP EDGE, NO GAPS)
          ===================================================================== */}
      <div className="relative w-full overflow-visible z-10">
        <div className="relative w-full h-[68vh] overflow-visible">
          {Array.from({ length: visibleCount }).map((_, slot) => {
            const currentTileWidth = tileWidth;
            const tileLeft = slot * currentTileWidth - subOffset;
            const tileCenter = tileLeft + currentTileWidth / 2;
            const centerRatio = Math.max(0, Math.min(1, tileCenter / windowDims.width));

            // Rising staircase heights: left 40% (phone: 27%) -> right 62% (phone: 44%)
            const baseHeight = windowDims.isMobile
              ? (0.27 + 0.17 * centerRatio) * windowDims.height
              : (0.4 + 0.22 * centerRatio) * windowDims.height;

            const totalTiles = PROJECTS.length;
            const projectIndex =
              (((Math.floor(stripOffset / currentTileWidth) + slot) % totalTiles) +
                totalTiles) %
              totalTiles;
            const isHovered = hoveredTileIndex === projectIndex;
            const tileHeight = isHovered
              ? baseHeight + windowDims.height * 0.06
              : baseHeight;

            const [imgUrl, name] = PROJECTS[projectIndex];

            // Parallax shift calculation
            const parallaxX = (centerRatio - 0.5) * -16;

            return (
              <div
                key={slot}
                style={{
                  width: `${currentTileWidth}px`,
                  height: `${tileHeight}px`,
                  transform: `translate3d(${tileLeft}px, 0px, 0px)`,
                  transition: isHovered
                    ? "height 0.25s cubic-bezier(0.16, 1, 0.3, 1)"
                    : "height 0.1s linear",
                }}
                className="absolute top-0 left-0 overflow-hidden bg-[#0c0c0c] border-r border-[#ecebe4]/20 group"
              >
                {/* Photo with Sideways Parallax & 4.5% Hover Zoom */}
                <div
                  className="w-[124%] h-full relative -left-[12%] overflow-hidden transition-transform duration-300 ease-out"
                  style={{
                    transform: `translateX(${parallaxX}%) scale(${
                      isHovered ? 1.045 : 1.0
                    })`,
                  }}
                >
                  <img
                    src={imgUrl}
                    alt={name}
                    className="w-full h-full object-cover object-center pointer-events-none"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-[#0c0c0c]/10" />
                </div>

                {/* Lemon "View project" pill (#f4ee7a) sliding in from tile's right edge */}
                <div
                  className={`absolute bottom-4 right-4 z-20 transition-transform duration-300 ease-out ${
                    isHovered ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#f4ee7a] text-[#0c0c0c] font-archivo font-extrabold text-[11px] uppercase tracking-wider shadow-lg">
                    <span>View project</span>
                    <span>→</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Caption under the Hovered Tile */}
        {hoveredTileIndex !== null && (
          <div
            className="absolute z-30 pointer-events-none transition-all duration-150"
            style={{
              top: `${hoveredPos.top + 14}px`,
              left: `${Math.max(16, Math.min(windowDims.width - 320, hoveredPos.left + 16))}px`,
            }}
          >
            <div className="font-archivo font-extrabold text-base sm:text-xl uppercase tracking-tighter text-[#0c0c0c] leading-none mb-1">
              {scrambledProjectName}
            </div>
            <div className="font-inter text-xs text-[#0c0c0c]/70 font-medium">
              {scrambledClientLine}
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          BOTTOM SECTION: WORDMARK, STUDIO DESCRIPTION, MENU BUTTON
          ===================================================================== */}
      <div className="relative z-20 px-6 sm:px-10 pb-6 pt-2">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6">
          {/* Bottom Left: Huge "KIKO" Wordmark */}
          <div className="leading-none select-none">
            <h1
              className="font-archivo font-black tracking-[-0.05em] text-[#0c0c0c] leading-none"
              style={{
                fontSize: windowDims.isMobile ? "33vw" : "18vw",
              }}
            >
              {heroWordmarkScramble}
            </h1>
          </div>

          {/* Bottom Right of Centre: KIKO STUDIO© and 3-line description */}
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-8 mb-2 md:mb-5">
            <div className="max-w-xs space-y-1.5 text-xs text-[#0c0c0c]/80 leading-relaxed font-inter">
              <div className="font-archivo font-black text-xs uppercase tracking-wider text-[#0c0c0c]">
                KIKO STUDIO©
              </div>
              <p>
                Playful digital experiences, tactile design systems & brand identities.
              </p>
              <p>We craft products that move, make sound, and feel alive.</p>
              <p className="text-[#0c0c0c] font-semibold">
                Based in Milan & Tokyo — working worldwide.
              </p>
            </div>

            {/* Black Square Menu Button with 2 lines */}
            <button
              onClick={() => {
                audio.playClick();
                const aboutEl = document.getElementById("about");
                if (aboutEl) aboutEl.scrollIntoView({ behavior: "smooth" });
              }}
              aria-label="Open Studio Menu"
              className="w-12 h-12 rounded-lg bg-[#0c0c0c] hover:bg-[#262626] text-[#ecebe4] flex flex-col justify-center items-center gap-1.5 transition-all shadow-md shrink-0 active:scale-95"
            >
              <span className="w-5 h-[2px] bg-[#ecebe4] rounded-full inline-block" />
              <span className="w-5 h-[2px] bg-[#ecebe4] rounded-full inline-block" />
            </button>
          </div>
        </div>

        {/* =====================================================================
            FOOTER BAR (Small caps, speaker toggle icon, socials)
            ===================================================================== */}
        <div className="mt-4 pt-3 border-t border-[#0c0c0c]/15 flex flex-wrap items-center justify-between gap-4 text-[11px] font-archivo font-bold uppercase tracking-wider text-[#0c0c0c]/80">
          <div className="flex items-center gap-4 flex-wrap">
            <span>© 2026 · STUDIO KIKO</span>
            <span>|</span>
            <a href="#about" className="hover:text-[#0c0c0c] transition-colors">
              PRIVACY
            </a>
            <span>|</span>
            <a href="#about" className="hover:text-[#0c0c0c] transition-colors">
              COOKIES
            </a>
            <span>|</span>
            {/* Speaker Sound Toggle Button */}
            <button
              onClick={toggleSound}
              className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded border border-[#0c0c0c]/30 hover:border-[#0c0c0c] text-[10px] tracking-widest text-[#0c0c0c] transition-colors"
              aria-label="Toggle Synthesized Audio"
            >
              <span>{soundActive ? "🔊 SOUND ON" : "🔇 SOUND OFF"}</span>
            </button>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0c0c0c] transition-colors"
            >
              LINKEDIN
            </a>
            <span>|</span>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#0c0c0c] transition-colors"
            >
              INSTAGRAM
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
