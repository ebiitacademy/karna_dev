"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

// =========================================================================
// 6 CURATED PRODUCTS (Ratio 3:4.1 Portrait Cards)
// =========================================================================
const PRODUCTS = [
  {
    id: "aero-chair",
    name: "AERO CHAIR",
    category: "Sculptural Seating",
    tagline: "Ultra-matte carbon composite lounge chair",
    image:
      "/projects/ebiit.png",
  },
  {
    id: "solaris-lamp",
    name: "SOLARIS LAMP",
    category: "Architectural Lighting",
    tagline: "Solid brushed brass ambient luminaire",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "kinetic-watch",
    name: "KINETIC WATCH",
    category: "Precision Horology",
    tagline: "Grade 5 titanium mechanical chronograph",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "prism-vase",
    name: "PRISM VASE",
    category: "Optical Glassware",
    tagline: "Fluted crystalline geometric vessel",
    image:
      "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "monolith-audio",
    name: "MONOLITH AUDIO",
    category: "Acoustic Engineering",
    tagline: "Cast aluminium wireless sound sculpture",
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: "terra-planter",
    name: "TERRA OBJECT",
    category: "Tactile Ceramics",
    tagline: "Hand-thrown volcanic stoneware artifact",
    image:
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1000&auto=format&fit=crop",
  },
];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isIntroDone, setIsIntroDone] = useState(false);
  const [cardWidth, setCardWidth] = useState(300);
  const [isHovered, setIsHovered] = useState(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  // Drag interaction states
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isSpringingBack, setIsSpringingBack] = useState(false);

  // Transition state: tracking the card currently in the flick-out arc
  const [flickingCard, setFlickingCard] = useState<{
    index: number;
    direction: "next" | "prev";
    phase: "arc" | "settle";
  } | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef({ x: 0, y: 0, time: 0 });
  const autoplayTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Measure card width dynamically based on clamp(150px, min(30vw, 50vh), 380px)
  useEffect(() => {
    const updateDimensions = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const targetW = Math.min(vw * 0.3, vh * 0.5);
      const clamped = Math.max(150, Math.min(targetW, 380));
      setCardWidth(clamped);
    };

    updateDimensions();
    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, []);

  // Detect prefers-reduced-motion
  useEffect(() => {
    if (typeof window !== "undefined") {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)");
      setIsReducedMotion(media.matches);
      const listener = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
      media.addEventListener("change", listener);
      return () => media.removeEventListener("change", listener);
    }
  }, []);

  // Intro animation sequence: cards fly up from below with +-24deg tilt
  useEffect(() => {
    if (isReducedMotion) {
      setIsIntroDone(true);
      return;
    }
    const timer = setTimeout(() => {
      setIsIntroDone(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, [isReducedMotion]);

  // Navigate to Next Card
  const handleNext = useCallback(() => {
    if (flickingCard) return;

    if (isReducedMotion) {
      setActiveIndex((prev) => (prev + 1) % PRODUCTS.length);
      return;
    }

    const currentFront = activeIndex;
    setFlickingCard({ index: currentFront, direction: "next", phase: "arc" });

    // Phase 1: 0.4s arc out to the left
    setTimeout(() => {
      // Advance active index
      setActiveIndex((prev) => (prev + 1) % PRODUCTS.length);
      // Phase 2: ease into back slot over 0.66s
      setFlickingCard({ index: currentFront, direction: "next", phase: "settle" });

      setTimeout(() => {
        setFlickingCard(null);
      }, 660);
    }, 400);
  }, [activeIndex, flickingCard, isReducedMotion]);

  // Navigate to Prev Card
  const handlePrev = useCallback(() => {
    if (flickingCard) return;

    if (isReducedMotion) {
      setActiveIndex((prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length);
      return;
    }

    const currentFront = activeIndex;
    setFlickingCard({ index: currentFront, direction: "prev", phase: "arc" });

    // Phase 1: 0.4s arc out to the right
    setTimeout(() => {
      // Retreat active index
      setActiveIndex((prev) => (prev - 1 + PRODUCTS.length) % PRODUCTS.length);
      // Phase 2: ease into back slot over 0.66s
      setFlickingCard({ index: currentFront, direction: "prev", phase: "settle" });

      setTimeout(() => {
        setFlickingCard(null);
      }, 660);
    }, 400);
  }, [activeIndex, flickingCard, isReducedMotion]);

  // Autoplay every 3.2s, paused on hover
  useEffect(() => {
    if (isReducedMotion || isHovered || isDragging || flickingCard) {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
      return;
    }

    autoplayTimerRef.current = setInterval(() => {
      handleNext();
    }, 3200);

    return () => {
      if (autoplayTimerRef.current) clearInterval(autoplayTimerRef.current);
    };
  }, [isReducedMotion, isHovered, isDragging, flickingCard, handleNext]);

  // Keyboard navigation (Arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev]);

  // Pointer drag events on front card
  const handlePointerDown = (e: React.PointerEvent) => {
    if (flickingCard) return;
    setIsDragging(true);
    setIsSpringingBack(false);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: performance.now(),
    };
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setDragOffset({ x: dx, y: dy });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);

    const dx = e.clientX - dragStartRef.current.x;
    const dt = performance.now() - dragStartRef.current.time;
    const velocityX = dx / Math.max(dt, 1); // px/ms

    const threshold = cardWidth * 0.22; // 22% of card width
    const fastFlick = 0.5; // >0.5 px/ms

    if (dx < -threshold || velocityX < -fastFlick) {
      // Swiped Left -> Next
      setDragOffset({ x: 0, y: 0 });
      handleNext();
    } else if (dx > threshold || velocityX > fastFlick) {
      // Swiped Right -> Prev
      setDragOffset({ x: 0, y: 0 });
      handlePrev();
    } else {
      // Spring back with elastic response
      setIsSpringingBack(true);
      setDragOffset({ x: 0, y: 0 });
      setTimeout(() => {
        setIsSpringingBack(false);
      }, 550);
    }
  };

  // Card dimensions based on 3:4.1 ratio
  const cardHeight = cardWidth * (4.1 / 3);

  // Deck Pose calculation for a card given its signed distance d
  const getDeckPose = (d: number) => {
    const absD = Math.abs(d);
    const signD = d === 0 ? 0 : d > 0 ? 1 : -1;

    // x = sign(d) * |d|^0.7 * cardWidth * 0.52
    const x = signD * Math.pow(absD, 0.7) * cardWidth * 0.52;
    // z = -|d| * 150
    const z = -absD * 150;
    // y = |d| * cardWidth * 0.015
    const y = absD * cardWidth * 0.015;
    // rotateY = -sign(d) * min(|d|, 3) * 20deg
    const rotateY = -signD * Math.min(absD, 3) * 20;
    // rotateZ = sign(d) * |d| * 2.2deg
    const rotateZ = signD * absD * 2.2;
    // scale = 1 - |d| * 0.035
    const scale = 1 - absD * 0.035;
    // zIndex = 20 - |d| * 2
    const zIndex = 20 - Math.round(absD * 2);
    // black shade overlay = min(0.18 + |d| * 0.2, 0.8) (0 on front card)
    const shadeOpacity = d === 0 ? 0 : Math.min(0.18 + absD * 0.2, 0.8);

    return { x, y, z, rotateY, rotateZ, scale, zIndex, shadeOpacity };
  };

  return (
    <section
      id="hero"
      ref={stageRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative w-full h-screen min-h-[640px] bg-[#050505] text-white overflow-hidden select-none flex items-center justify-center font-space-grotesk"
      style={{
        backgroundColor: "var(--hero-stage-bg, #050505)",
        perspective: "var(--hero-stage-perspective, 1400px)",
      }}
    >
      {/* =====================================================================
          HEAVILY BLURRED AMBIENT GLOW (90px blur, 16% opacity crossfade)
          ===================================================================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 flex items-center justify-center">
        {PRODUCTS.map((prod, idx) => (
          <div
            key={prod.id}
            className="absolute inset-0 transition-opacity duration-700 ease-in-out flex items-center justify-center"
            style={{
              opacity: idx === activeIndex ? "var(--hero-glow-opacity, 0.16)" : 0,
            }}
          >
            <div
              className="w-[85vw] max-w-[800px] aspect-[4/3] rounded-full"
              style={{
                backgroundImage: `url(${prod.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                filter: "blur(var(--hero-glow-blur, 90px)) saturate(1.8)",
                transform: "scale(1.2)",
              }}
            />
          </div>
        ))}
      </div>

      {/* =====================================================================
          3D FANNED DECK STAGE (Center of Viewport)
          ===================================================================== */}
      <div
        className="relative flex items-center justify-center z-10"
        style={{
          width: `${cardWidth}px`,
          height: `${cardHeight}px`,
          transformStyle: "preserve-3d",
        }}
      >
        {PRODUCTS.map((product, index) => {
          // Compute signed distance d in [-2, 3]
          let d = index - activeIndex;
          if (d > 3) d -= 6;
          if (d < -2) d += 6;

          const isFront = d === 0;
          const pose = getDeckPose(d);

          // Intro Initial Pose (before intro completes)
          // Cards fly up from below with +-24deg tilt, back cards first
          const isFlyingIn = !isIntroDone && !isReducedMotion;
          const introDelay = `${(3 - Math.abs(d)) * 0.07}s`;
          const introTilt = d >= 0 ? 24 : -24;

          // Flick-Out Animation State
          const isFlicking = flickingCard && flickingCard.index === index;
          const flickDir = flickingCard?.direction === "next" ? -1 : 1;

          let transformStyle = "";
          let zIndexStyle = pose.zIndex;
          let transitionStyle = "";

          if (isFlyingIn) {
            transformStyle = `translate3d(${pose.x}px, 120vh, ${pose.z
              }px) rotateY(${pose.rotateY}deg) rotateZ(${introTilt}deg) scale(${pose.scale})`;
            transitionStyle = `transform 1.4s cubic-bezier(0.16, 1, 0.3, 1) ${introDelay}`;
          } else if (isFlicking && flickingCard?.phase === "arc") {
            // Arc out over 0.4s: x +-105%, y -6%, rotateZ -+14deg, rotateY +-30deg, scale 0.96
            const arcX = flickDir * cardWidth * 1.05;
            const arcY = -cardHeight * 0.06;
            const arcRotateZ = flickDir * 14;
            const arcRotateY = -flickDir * 30;
            transformStyle = `translate3d(${arcX}px, ${arcY}px, 60px) rotateY(${arcRotateY}deg) rotateZ(${arcRotateZ}deg) scale(0.96)`;
            zIndexStyle = 25; // on top during arc
            transitionStyle = `transform 0.4s cubic-bezier(0.215, 0.61, 0.355, 1)`;
          } else if (isFlicking && flickingCard?.phase === "settle") {
            // Drop z-index and ease into back slot (0.66s expo.out)
            transformStyle = `translate3d(${pose.x}px, ${pose.y}px, ${pose.z}px) rotateY(${pose.rotateY}deg) rotateZ(${pose.rotateZ}deg) scale(${pose.scale})`;
            zIndexStyle = 12;
            transitionStyle = `transform 0.66s cubic-bezier(0.16, 1, 0.3, 1)`;
          } else if (isFront && isDragging) {
            // Interactive pointer drag on front card
            const dragRotZ = dragOffset.x * 0.045;
            const dragRotY = -dragOffset.x * 0.025;
            transformStyle = `translate3d(${dragOffset.x}px, ${dragOffset.y * 0.25
              }px, 40px) rotateY(${dragRotY}deg) rotateZ(${dragRotZ}deg) scale(1.02)`;
            transitionStyle = "none";
            zIndexStyle = 30;
          } else if (isFront && isSpringingBack) {
            // Elastic snap-back
            transformStyle = `translate3d(0px, 0px, 0px) rotateY(0deg) rotateZ(0deg) scale(1)`;
            transitionStyle = `transform 0.55s cubic-bezier(0.34, 1.56, 0.64, 1)`;
            zIndexStyle = 22;
          } else {
            // Standard pose tweening (0.95s expo.out, delayed 0.03s per step of distance)
            transformStyle = `translate3d(${pose.x}px, ${pose.y}px, ${pose.z}px) rotateY(${pose.rotateY}deg) rotateZ(${pose.rotateZ}deg) scale(${pose.scale})`;
            const stepDelay = `${Math.abs(d) * 0.03}s`;
            transitionStyle = isReducedMotion
              ? "none"
              : `transform 0.95s cubic-bezier(0.16, 1, 0.3, 1) ${stepDelay}`;
          }

          // Responsive font size for product name (~13% of card width)
          const nameFontSize = Math.max(18, Math.round(cardWidth * 0.13));

          return (
            <div
              key={product.id}
              onPointerDown={isFront ? handlePointerDown : undefined}
              onPointerMove={isFront ? handlePointerMove : undefined}
              onPointerUp={isFront ? handlePointerUp : undefined}
              className={`absolute top-0 left-0 rounded-[14px] overflow-hidden shadow-2xl border border-white/15 cursor-grab active:cursor-grabbing will-change-transform ${isFront ? "touch-none" : "pointer-events-none"
                }`}
              style={{
                width: `${cardWidth}px`,
                height: `${cardHeight}px`,
                borderRadius: "var(--hero-card-radius, 14px)",
                transform: transformStyle,
                zIndex: zIndexStyle,
                transition: transitionStyle,
              }}
            >
              {/* Product Background Image */}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover object-center pointer-events-none"
                loading="eager"
              />

              {/* Black Shade Overlay based on signed distance d */}
              <div
                className="absolute inset-0 bg-black pointer-events-none transition-opacity duration-500 ease-out"
                style={{
                  opacity: isFlicking ? 0.35 : pose.shadeOpacity,
                }}
              />

              {/* Front Card Centred Product Name & CTA Button */}
              {isFront && (
                <div className="absolute inset-0 p-6 flex flex-col justify-between items-center text-center z-10 pointer-events-none">
                  {/* Subtle Category Pill Tag at Top */}
                  <div className="pt-2 animate-in fade-in duration-500">
                    <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] tracking-widest uppercase font-space-mono text-white/70">
                      {product.category}
                    </span>
                  </div>

                  {/* Large Centred Product Name (weight 500, ~13% of card width) */}
                  <div className="my-auto px-2 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
                    <h2
                      className="font-medium text-white tracking-tight drop-shadow-md leading-tight"
                      style={{
                        fontSize: `${nameFontSize}px`,
                      }}
                    >
                      {product.name}
                    </h2>
                    <p className="text-white/70 text-xs font-normal tracking-wide mt-1.5 max-w-[240px] mx-auto line-clamp-1">
                      {product.tagline}
                    </p>
                  </div>

                  {/* Dark Pill "Get this product" Button (Space Mono, near bottom) */}
                  <div className="pb-3 pointer-events-auto animate-in fade-in duration-500 delay-300">
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-space-mono tracking-wider uppercase transition-all duration-300 group shadow-lg active:scale-95"
                      style={{
                        backgroundColor: "var(--hero-btn-bg, rgba(14, 14, 18, 0.85))",
                        borderColor: "var(--hero-btn-border, rgba(255, 255, 255, 0.16))",
                        borderWidth: "1px",
                        color: "var(--hero-btn-text, #ffffff)",
                        backdropFilter: "blur(12px)",
                      }}
                    >
                      <span>Get this product</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* =====================================================================
          ROUND PREV / NEXT ARROW BUTTONS (Left and Right Screen Edges)
          ===================================================================== */}
      <button
        onClick={handlePrev}
        aria-label="Previous product"
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/40 hover:bg-white text-white hover:text-black border border-white/20 hover:border-white flex items-center justify-center transition-all duration-200 backdrop-blur-md shadow-xl active:scale-90"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={handleNext}
        aria-label="Next product"
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/40 hover:bg-white text-white hover:text-black border border-white/20 hover:border-white flex items-center justify-center transition-all duration-200 backdrop-blur-md shadow-xl active:scale-90"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* =====================================================================
          SUBTLE STAGE PAGINATION DOTS & COUNTER (Bottom Edge)
          ===================================================================== */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 font-space-mono text-xs text-white/50">
        <span>0{activeIndex + 1}</span>
        <div className="flex items-center gap-1.5">
          {PRODUCTS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              aria-label={`Jump to product 0${idx + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${idx === activeIndex
                ? "w-6 bg-white"
                : "w-1.5 bg-white/25 hover:bg-white/50"
                }`}
            />
          ))}
        </div>
        <span>0{PRODUCTS.length}</span>
      </div>
    </section>
  );
}
