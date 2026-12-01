import React, { useState, useEffect, useRef } from "react";
import solutionOrbitGif from "../assets/Solution_Orbit.gif";

export default function SolutionsSection() {
  const [shouldLoad, setShouldLoad] = useState(false);
  const containerRef = useRef(null);

  // High-performance lazy-loading: Pre-loads 300px before reaching section
  // Ensures zero impact on initial page load with smooth 60fps rendering
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="solutions"
      ref={containerRef}
      style={{ fontFamily: "'Inter', sans-serif" }}
      className="w-full bg-black text-white py-20 md:py-28 relative overflow-hidden border-t border-b border-zinc-900"
    >
      {/* ── SUBTLE AMBIENT BACKDROP GLOW ── */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 lg:w-[480px] lg:h-[480px] bg-blue-600/10 blur-[140px] pointer-events-none rounded-full" />

      {/* ── CONSISTENT SITE CONTAINER (Matches Hero & Services alignment) ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 md:px-12 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* ── LEFT: 3D ORBIT (Optimally sized & left-aligned) ── */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-start">
            <div className="w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[460px] xl:max-w-[500px] aspect-square flex items-center justify-center">
              {shouldLoad ? (
                <img
                  src={solutionOrbitGif}
                  alt="BlocNexus 3D Multi-Orbit"
                  decoding="async"
                  loading="lazy"
                  className="w-full h-full object-contain select-none pointer-events-none drop-shadow-[0_0_50px_rgba(37,99,235,0.18)] will-change-transform"
                  style={{ transform: "translateZ(0)" }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full border border-zinc-800/60 animate-pulse bg-zinc-900/20" />
                </div>
              )}
            </div>
          </div>

          {/* ── RIGHT: BALANCED TYPOGRAPHY & KEY METRICS ── */}
          <div className="lg:col-span-7 flex flex-col justify-center">

            {/* Big Two-Tone Quote: White First Line, Grey Second Line — Blockaid Tier-1 Confidence */}
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-light tracking-tight leading-[1.15] mb-8">
              <span className="text-white block font-light">
                The security layer built to protect every transaction.
              </span>
              <span className="text-zinc-500 block font-light mt-1.5">
                Eliminating zero-day exploits before they reach your users.
              </span>
            </h2>

            {/* Professional Information & Metrics — Light Orange & Grey Combined */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-zinc-900">

              {/* Stat 1 */}
              <div>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight mb-2">
                  <span className="text-orange-500 font-light">15+</span>{" "}
                  <span className="text-zinc-400 font-light">Chains</span>
                </div>
                <p className="text-sm sm:text-base text-zinc-500 font-light leading-relaxed">
                  Multi-chain coverage across EVM, Solana, Move, Cosmos &amp; L2 networks.
                </p>
              </div>

              {/* Stat 2: False Detection <5% */}
              <div>
                <div className="text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight mb-2">
                  <span className="text-orange-500 font-light">&lt;5%</span>{" "}
                  <span className="text-zinc-400 font-light">False Detection</span>
                </div>
                <p className="text-sm sm:text-base text-zinc-500 font-light leading-relaxed">
                  Deterministic precision catching novel attack vectors without blocking legitimate users.
                </p>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}