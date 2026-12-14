"use client";

import React from "react";
import { INDUSTRIES_GALLERY, FLOMECH_SERVICES } from "@/data/flomechData";
import {
  ArrowRight,
  Sliders,
  Droplet,
  Activity,
  Wrench,
  Factory,
  Briefcase,
  Check,
} from "lucide-react";

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "control-solutions": Sliders,
  "pumping-systems": Droplet,
  instrumentation: Activity,
  "spare-parts": Wrench,
  "industry-expertise": Factory,
  "b2b-solutions": Briefcase,
};

export function IndustriesAndServicesSection({
  onSelectService,
}: {
  onSelectService?: (category: string) => void;
}) {
  const visibleIndustries = INDUSTRIES_GALLERY;

  return (
    <>
      {/* SECTION 15: INDUSTRIES WE SERVE */}
      <section
        id="industries"
        className="relative py-24 sm:py-32 bg-[#050505] border-t border-white/10 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
              Global Process Presence
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              ENGINEERING SOLUTIONS ACROSS CRITICAL INDUSTRIES.
            </h2>
            <p className="text-base text-[#A6AFB8]">
              Flomech serves critical process industries worldwide with engineered control valves, pumping systems, instrumentation, and spare parts.
            </p>
          </div>

          {/* Flomech Core Process Industries Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pb-4">
            {visibleIndustries.map((ind) => (
              <div
                key={ind.name}
                className="group relative h-[380px] rounded-3xl overflow-hidden border border-white/10 bg-[#0A0D12]"
              >
                <img
                  src={ind.image}
                  alt={ind.name}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-75"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(5,5,5,0.2) 0%, rgba(5,5,5,0.55) 45%, rgba(5,5,5,0.96) 100%)",
                  }}
                />

                <div className="relative z-10 h-full p-6 flex flex-col justify-between">
                  <span
                    className={`self-start px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border backdrop-blur-md ${
                      ind.scope === "Flomech Core Sector"
                        ? "bg-[#087BB5]/30 border-[#00C8E8]/50 text-[#00C8E8]"
                        : "bg-black/65 border-white/20 text-white"
                    }`}
                  >
                    {ind.scope}
                  </span>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-display font-bold text-white">
                      {ind.name}
                    </h3>
                    <p className="text-sm text-[#A6AFB8] leading-relaxed">
                      {ind.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 16: FLOMECH SERVICES */}
      <section
        id="services"
        className="relative py-24 sm:py-32 bg-[#0A0D12] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
              End-to-End Engineering Capabilities
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              COMPLETE ENGINEERED SOLUTIONS.
            </h2>
            <p className="text-base text-[#A6AFB8]">
              At Flomech, we deliver innovative and reliable engineering solutions designed to meet the unique operational challenges of process industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FLOMECH_SERVICES.map((srv) => {
              const Icon = SERVICE_ICONS[srv.id] || Sliders;
              return (
                <div
                  key={srv.id}
                  className={`p-7 rounded-3xl border transition-all flex flex-col justify-between gap-6 ${
                    srv.featuredProduct
                      ? "bg-gradient-to-b from-[#071A2A] to-[#050505] border-[#00C8E8]/55 shadow-[0_20px_60px_rgba(8,123,181,0.18)]"
                      : "bg-[#050505] border-white/10 hover:border-[#087BB5]/70"
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-[#071A2A] border border-[#087BB5]/50 flex items-center justify-center text-[#00C8E8]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono text-[#A6AFB8]">{srv.code}</span>
                    </div>

                    <div>
                      <h3 className="text-xl font-display font-bold text-white">
                        {srv.title}
                      </h3>
                      <p className="text-sm text-[#A6AFB8] mt-2 leading-relaxed">
                        {srv.summary}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-2 border-t border-white/10">
                      {srv.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs sm:text-sm text-white/90">
                          <Check className="w-3.5 h-3.5 text-[#00C8E8] shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {srv.featuredProduct && (
                      <div className="p-3.5 rounded-xl bg-black/50 border border-[#00C8E8]/30 space-y-1">
                        <div className="text-[10px] font-mono uppercase tracking-widest text-[#00C8E8]">
                          Featured Pumping Showcase
                        </div>
                        <div className="text-xs font-semibold text-white">
                          Orion Series Horizontal Slurry Pump
                        </div>
                        <a
                          href="#teardown"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-[#00C8E8] hover:underline"
                        >
                          Inspect 30 FPS Teardown <ArrowRight className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onSelectService?.(
                        srv.id === "control-solutions"
                          ? "Control Valves"
                          : srv.id === "pumping-systems"
                          ? "Orion Series Slurry Pumps"
                          : srv.id === "instrumentation"
                          ? "Instrumentation"
                          : srv.id === "spare-parts"
                          ? "Spare Parts"
                          : "Other Engineering Requirements"
                      )
                    }
                    className="self-start inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white hover:text-[#00C8E8] transition-colors"
                  >
                    Discuss {srv.title.split(" ")[0]} Solution
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
