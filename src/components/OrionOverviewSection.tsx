"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Gauge,
  Clock,
  Zap,
  Lock,
  Boxes,
  Wrench,
  Repeat,
  ArrowDownRight,
} from "lucide-react";

const ADVANTAGES = [
  {
    icon: ShieldCheck,
    title: "Heavy-Duty Construction",
    detail: "Extra-thick castings at known wear zones paired with oversized alloy/carbon steel shafts.",
  },
  {
    icon: Gauge,
    title: "Reliable Operation",
    detail: "Self-contained grease-lubricated taper roller bearing cartridge built for continuous duty.",
  },
  {
    icon: Clock,
    title: "Long Wear Life",
    detail: "Case and impeller matched for minimal hydraulic turbulence and even wear distribution.",
  },
  {
    icon: Zap,
    title: "Hydraulic Efficiency",
    detail: "CFD-informed radial and mixed-flow vane geometry operating close to best efficiency point.",
  },
  {
    icon: Lock,
    title: "Multiple Sealing Arrangements",
    detail: "Full flow, low flow, dry dynamic expeller seal, and slurry mechanical seal configurations.",
  },
  {
    icon: Boxes,
    title: "Modular Design",
    detail: "Common mechanical frames accommodate diverse wet-end configurations and drive setups.",
  },
  {
    icon: Wrench,
    title: "Maintenance Accessibility",
    detail: "Back pull-out and front pull-out removal plus on-site impeller wear clearance adjustment.",
  },
  {
    icon: Repeat,
    title: "Interchangeable Wear Components",
    detail: "High Chrome hard-metal and natural rubber wet ends interchange on corresponding platforms.",
  },
];

export function OrionOverviewSection() {
  return (
    <section
      id="orion-series"
      className="relative py-24 sm:py-32 bg-[#0A0D12] border-t border-white/10 overflow-hidden"
    >
      <div className="absolute inset-0 tech-grid-fine opacity-40 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-16">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-block text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
              Flagship Product Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-[-0.025em] leading-[1.06] text-white">
              BUILT TO MOVE THE TOUGHEST SLURRIES.
            </h2>
            <p className="text-base sm:text-lg text-[#A6AFB8] max-w-2xl">
              Discover the engineering behind the{" "}
              <span className="text-white font-semibold">
                Orion Series Horizontal Slurry Pump
              </span>{" "}
              — engineered for abrasive mineral, industrial, and high-solids fluid transfer with lowest lifetime cost.
            </p>
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <a
              href="#teardown"
              className="group inline-flex items-center gap-3 px-6 py-4 rounded-2xl bg-[#071A2A] border border-[#087BB5]/50 hover:border-[#00C8E8] transition-all duration-300"
            >
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#00C8E8]">
                  Interactive 30 FPS Sequence
                </div>
                <div className="text-sm font-semibold text-white">
                  Launch Scroll-Controlled Teardown
                </div>
              </div>
              <ArrowDownRight className="w-5 h-5 text-[#00C8E8] group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* 8 Key Engineering Advantages */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {ADVANTAGES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.04 }}
                className="group p-6 rounded-2xl bg-[#050505]/90 border border-white/10 hover:border-[#087BB5]/70 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#087BB5]/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-10 h-10 rounded-xl bg-[#071A2A] border border-[#087BB5]/40 flex items-center justify-center mb-4 text-[#00C8E8]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-semibold text-white mb-2 tracking-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A6AFB8] leading-relaxed">{item.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
