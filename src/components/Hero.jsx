import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

// Vertical Text Scroll Component (bottom-to-top transition matching product page)
function VerticalTextScroll({
  items = ["Smart Contracts", "Protocols", "dApps", "DeFi Platforms"],
  interval = 2200,
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length);
    }, interval);
    return () => clearInterval(timer);
  }, [items.length, interval]);

  return (
    <span className="inline-flex overflow-hidden align-bottom h-[1.12em] relative">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-blue-600 font-light whitespace-nowrap inline-block"
        >
          {items[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/*
  GridTracePulse — Pure CSS/SVG, zero JS frame cost.
  5 clean short paths along exact 45px grid lines.
  Each path ends with a sharp arrowhead marker (not a dot).
*/
function GridTracePulse() {
  const CELL = 45;

  // 5 short, clean paths — each only 1-2 turns, professional spacing
  const paths = [
    { points: [[16,2],[21,2],[21,5]],         delay: 0,   dur: 3.4 },
    { points: [[19,5],[25,5],[25,8]],         delay: 1.2, dur: 3.8 },
    { points: [[22,1],[22,4],[27,4]],         delay: 2.5, dur: 3.2 },
    { points: [[17,8],[22,8],[22,5],[27,5]],  delay: 0.6, dur: 4.0 },
    { points: [[24,3],[24,7],[29,7]],         delay: 3.1, dur: 3.6 },
  ];

  const VW = 31 * CELL;
  const VH = 12 * CELL;
  const ARROW_ID = "gridarrow";

  return (
    <div
      aria-hidden="true"
      className="hidden md:block absolute left-[60%] right-0 top-0 bottom-0 h-full pointer-events-none z-5 overflow-hidden"
    >
      <style>{`
        @keyframes gridPulse {
          0%   { stroke-dashoffset: var(--len); opacity: 0; }
          10%  { opacity: 0.9; }
          62%  { stroke-dashoffset: 0; opacity: 0.9; }
          80%  { stroke-dashoffset: 0; opacity: 0; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
      `}</style>
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${VW} ${VH}`}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        overflow="visible"
      >
        <defs>
          {/* Sharp arrowhead marker — points in direction of stroke */}
          <marker
            id={ARROW_ID}
            markerWidth="7"
            markerHeight="7"
            refX="6"
            refY="3.5"
            orient="auto"
            markerUnits="strokeWidth"
          >
            <path d="M0,0.5 L0,6.5 L7,3.5 Z" fill="rgba(0,0,0,0.88)" />
          </marker>
        </defs>

        {paths.map((path, i) => {
          const pts = path.points.map(([cx, cy]) => `${cx * CELL},${cy * CELL}`).join(" ");

          // Compute path length
          let len = 0;
          for (let s = 0; s < path.points.length - 1; s++) {
            const [ax, ay] = path.points[s];
            const [bx, by] = path.points[s + 1];
            len += Math.hypot((bx - ax) * CELL, (by - ay) * CELL);
          }
          const lenStr = len.toFixed(1);

          return (
            <polyline
              key={i}
              points={pts}
              fill="none"
              stroke="rgba(0,0,0,0.82)"
              strokeWidth="1"
              strokeLinecap="butt"
              strokeLinejoin="miter"
              strokeDasharray={lenStr}
              strokeDashoffset={lenStr}
              markerEnd={`url(#${ARROW_ID})`}
              style={{
                "--len": lenStr,
                animation: `gridPulse ${path.dur}s ease-in-out ${path.delay}s infinite`,
                willChange: "stroke-dashoffset, opacity",
              }}
            />
          );
        })}
      </svg>
    </div>
  );
}

export default function Hero() {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  // Lazy-load the video only after the page is interactive — never blocks LCP
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const load = () => {
      if (el.dataset.src) {
        el.src = el.dataset.src;
        el.load();
      }
    };
    if ("requestIdleCallback" in window) {
      requestIdleCallback(load, { timeout: 2000 });
    } else {
      setTimeout(load, 1500);
    }
  }, []);

  return (
    <section
      id="home"
      style={{ fontFamily: "'Inter', sans-serif" }}
      className="relative min-h-[85vh] md:min-h-screen overflow-hidden bg-[#F4F3F1] text-zinc-900 pt-28 md:pt-36 pb-16"
    >
      {/* ── BACKGROUND GRID & TEXTURE (Matches product pages light theme) ── */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0, 0, 0, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 0, 0, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: "45px 45px"
        }}
      />

      {/* ── PURE CSS SVG GRID TRACE PULSES (zero JS frame cost) ── */}
      <GridTracePulse />

      <div className="relative z-10 lg:-mt-3 max-w-7xl mx-auto px-5 sm:px-6 md:px-12 flex items-center min-h-[75vh]">
        <div className="w-full max-w-full md:max-w-4xl">

          {/* HEADLINE WITH VERTICAL TEXT SCROLL */}
          <h1 className="text-black font-light tracking-tight leading-[1.05] text-[44px] xs:text-[50px] sm:text-6xl lg:text-7xl flex flex-wrap items-baseline gap-x-2.5 sm:gap-x-3">
            <span>Secure</span>
            <VerticalTextScroll
              items={[
                "Smart Contracts",
                "Protocols",
                "dApps",
                "DeFi Platforms",
              ]}
            />
            <div className="w-full mt-2 text-black font-light">
              Auditing &amp; Consultation.
            </div>
          </h1>

          {/* TAGLINE */}
          <p className="mt-6 text-zinc-700 text-base md:text-2xl font-light leading-relaxed max-w-2xl">
            Build secure systems. Launch trusted Web3 protocols with confidence. Comprehensive line-by-line manual code audits, formal verification, and penetration testing.
          </p>

          {/* CTA BUTTONS (High-Contrast White and Black Design) */}
          <div className="mt-10 flex flex-wrap gap-4 items-center w-full sm:w-auto">
            <button
              onClick={() => navigate("/request-a-quote")}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-black hover:bg-zinc-800 text-white font-medium text-base transition-all duration-200 shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              Get an Audit
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => {
                document.getElementById("solutions")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white border border-zinc-300 hover:border-black text-zinc-900 font-medium text-base transition-all duration-200 shadow-xs cursor-pointer flex items-center justify-center gap-2"
            >
              <Zap size={18} className="text-zinc-700" />
              View Services
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}