"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Layers } from "lucide-react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#050505] pt-24 pb-10"
    >
      {/* Studio Backdrop & Subtle Technical Grid */}
      <div className="absolute inset-0 tech-grid-bg opacity-45 pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 60% at 62% 52%, rgba(8,123,181,0.22) 0%, rgba(7,26,42,0.25) 45%, rgba(5,5,5,0.96) 80%)",
        }}
      />

      {/* Ambient Cyan Rim Glow */}
      <div className="absolute top-1/4 right-[10%] w-[520px] h-[520px] rounded-full bg-[#087BB5]/15 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-[12%] w-[360px] h-[360px] rounded-full bg-[#00C8E8]/8 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex-1 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-6 space-y-6 pt-4 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#00C8E8]/30 bg-[#071A2A]/70 backdrop-blur-md"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00C8E8] animate-pulse" />
            <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#00C8E8]">
              FLOMECH • ENGINEERED SOLUTIONS
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.22em] text-[#A6AFB8]">
              Engineering Precision. Industrial Performance.
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.03em] leading-[1.03] text-white">
              ENGINEERED FOR{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#8EDCF2] to-[#087BB5]">
                INDUSTRIAL EXCELLENCE.
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-[#A6AFB8] max-w-xl leading-relaxed"
          >
            Precision-driven solutions. Reliable performance. Engineering that moves industries forward. Delivering engineered solutions across pumps, control valves, instrumentation, and industrial services.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#services"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-white text-[#050505] hover:bg-[#00C8E8] transition-all duration-300 text-xs sm:text-sm font-bold tracking-[0.1em] uppercase shadow-[0_0_30px_rgba(255,255,255,0.18)]"
            >
              Explore Our Solutions
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#teardown"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full border border-white/20 bg-white/[0.03] hover:border-[#00C8E8] hover:bg-[#087BB5]/20 text-white transition-all duration-300 text-xs sm:text-sm font-semibold tracking-[0.1em] uppercase backdrop-blur-md"
            >
              <Layers className="w-4 h-4 text-[#00C8E8]" />
              Discover Orion Series
            </a>
          </motion.div>

          {/* Subtle Studio Telemetry Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 max-w-lg"
          >
            <div>
              <div className="text-xs font-mono text-[#00C8E8] tracking-wider">ORION SERIES</div>
              <div className="text-xs text-[#A6AFB8] mt-0.5">HM · HR · MM · MR</div>
            </div>
            <div>
              <div className="text-xs font-mono text-white tracking-wider">50 – 500 MM</div>
              <div className="text-xs text-[#A6AFB8] mt-0.5">Inlet Connections</div>
            </div>
            <div>
              <div className="text-xs font-mono text-white tracking-wider">EST. 2022</div>
              <div className="text-xs text-[#A6AFB8] mt-0.5">Coimbatore, India</div>
            </div>
          </motion.div>
        </div>

        {/* Right Photorealistic Studio Orion Pump Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative flex items-center justify-center"
        >
          <div className="relative w-full aspect-[16/10] max-w-2xl">
            {/* Subtle continuous floating studio motion */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full h-full rounded-3xl overflow-hidden border border-white/10 bg-[#050505] shadow-[0_30px_90px_rgba(8,123,181,0.22)]"
            >
              <img
                src="/images/orion-pump-hero.webp"
                alt="Orion Series Horizontal Slurry Pump in industrial engineering studio"
                className="w-full h-full object-cover object-center scale-[1.03]"
              />
              {/* Soft vignette blending studio edges */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at 52% 48%, transparent 45%, rgba(5,5,5,0.88) 100%)",
                }}
              />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-[11px] font-mono text-[#A6AFB8]">
                <span className="px-2.5 py-1 rounded-full bg-black/70 border border-white/10 backdrop-blur-md text-white">
                  ORION SERIES HORIZONTAL SLURRY PUMP
                </span>
                <span className="hidden sm:inline-block px-2.5 py-1 rounded-full bg-[#071A2A]/80 border border-[#00C8E8]/30 text-[#00C8E8]">
                  FLAGSHIP PUMPING SYSTEM
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <div className="relative z-10 flex justify-center pt-4">
        <a
          href="#orion-series"
          className="inline-flex flex-col items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.25em] text-[#A6AFB8] hover:text-[#00C8E8] transition-colors"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-[#00C8E8]" />
        </a>
      </div>
    </section>
  );
}
