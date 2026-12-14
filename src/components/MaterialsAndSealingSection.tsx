"use client";

import React, { useState } from "react";
import { MATERIALS_OF_CONSTRUCTION, SEALING_OPTIONS, type SealingOption } from "@/data/orionPumpData";
import { OrionPumpScene, type WetEndMaterialMode } from "./three/OrionPumpScene";
import { Shield, AlertCircle, Layers, Droplets } from "lucide-react";

function SealCutawayDiagram({ sealId }: { sealId: SealingOption["id"] }) {
  // Crisp technical cross-section SVG depicting each of the 4 brochure sealing arrangements
  return (
    <div className="relative w-full h-64 sm:h-72 rounded-2xl bg-[#050505] border border-white/10 flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 tech-grid-fine opacity-40" />
      <svg viewBox="0 0 420 220" className="relative z-10 w-full h-full max-w-md" role="img" aria-label={`${sealId} sealing cutaway diagram`}>
        {/* Shaft center axis */}
        <line x1="20" y1="110" x2="400" y2="110" stroke="#00C8E8" strokeOpacity="0.35" strokeDasharray="6 4" />
        {/* Carbon steel shaft */}
        <rect x="30" y="92" width="350" height="36" rx="2" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="1" />
        {/* High chrome shaft sleeve */}
        <rect x="115" y="88" width="160" height="44" rx="2" fill="#64748B" stroke="#CBD5E1" strokeWidth="1" />
        {/* Stuffing box / housing walls */}
        <path d="M 110 42 L 265 42 L 265 82 L 155 82 L 155 68 L 110 68 Z" fill="#087BB5" fillOpacity="0.85" stroke="#38BDF8" strokeWidth="1" />
        <path d="M 110 178 L 265 178 L 265 138 L 155 138 L 155 152 L 110 152 Z" fill="#087BB5" fillOpacity="0.85" stroke="#38BDF8" strokeWidth="1" />

        {sealId === "full-flow" && (
          <>
            {/* Lip seal at box bottom + Lantern ring at bottom + multiple packing rings */}
            <rect x="242" y="70" width="14" height="18" fill="#00C8E8" />
            <rect x="242" y="132" width="14" height="18" fill="#00C8E8" />
            {[168, 186, 204, 222].map((x) => (
              <g key={x}>
                <rect x={x} y="72" width="12" height="16" fill="#D97706" rx="1" />
                <rect x={x} y="132" width="12" height="16" fill="#D97706" rx="1" />
              </g>
            ))}
            {/* Flush port */}
            <path d="M 248 24 L 248 68" stroke="#00C8E8" strokeWidth="4" />
            <text x="248" y="18" textAnchor="middle" fill="#00C8E8" fontSize="10" fontFamily="monospace">FULL FLUSH</text>
          </>
        )}

        {sealId === "low-flow" && (
          <>
            {/* One packing ring IN FRONT of lantern ring */}
            <rect x="240" y="72" width="14" height="16" fill="#D97706" rx="1" />
            <rect x="240" y="132" width="14" height="16" fill="#D97706" rx="1" />
            <rect x="218" y="70" width="16" height="18" fill="#00C8E8" />
            <rect x="218" y="132" width="16" height="18" fill="#00C8E8" />
            {[172, 192].map((x) => (
              <g key={x}>
                <rect x={x} y="72" width="12" height="16" fill="#D97706" rx="1" />
                <rect x={x} y="132" width="12" height="16" fill="#D97706" rx="1" />
              </g>
            ))}
            <path d="M 226 24 L 226 68" stroke="#00C8E8" strokeWidth="2.5" />
            <text x="226" y="18" textAnchor="middle" fill="#00C8E8" fontSize="10" fontFamily="monospace">LOW FLOW</text>
          </>
        )}

        {sealId === "expeller" && (
          <>
            {/* Hydrodynamic Expeller wheel + Back Impeller Vanes + 3 rings stationary packing */}
            <path d="M 268 48 L 296 48 L 296 172 L 268 172 L 268 134 L 284 134 L 284 86 L 268 86 Z" fill="#C4A470" stroke="#FDE68A" strokeWidth="1" />
            <rect x="298" y="34" width="22" height="152" fill="#B45309" fillOpacity="0.85" />
            {[170, 188, 206].map((x) => (
              <g key={x}>
                <rect x={x} y="72" width="12" height="16" fill="#D97706" rx="1" />
                <rect x={x} y="132" width="12" height="16" fill="#D97706" rx="1" />
              </g>
            ))}
            <text x="282" y="22" textAnchor="middle" fill="#FDE68A" fontSize="10" fontFamily="monospace">EXPELLER DRY SEAL</text>
          </>
        )}

        {sealId === "mechanical" && (
          <>
            {/* Cartridge mechanical seal faces & barrier fluid */}
            <rect x="155" y="64" width="95" height="24" fill="#CBD5E1" stroke="#00C8E8" strokeWidth="1.2" rx="2" />
            <rect x="155" y="132" width="95" height="24" fill="#CBD5E1" stroke="#00C8E8" strokeWidth="1.2" rx="2" />
            <rect x="206" y="68" width="10" height="20" fill="#00C8E8" />
            <rect x="206" y="132" width="10" height="20" fill="#00C8E8" />
            <path d="M 190 24 L 190 64" stroke="#00C8E8" strokeWidth="3" />
            <text x="190" y="18" textAnchor="middle" fill="#00C8E8" fontSize="10" fontFamily="monospace">BARRIER / FRONT FLUSH</text>
          </>
        )}

        <text x="38" y="114" fill="#050505" fontSize="10" fontWeight="bold" fontFamily="monospace">DRIVE SHAFT</text>
        <text x="342" y="114" fill="#050505" fontSize="10" fontWeight="bold" fontFamily="monospace">WET END</text>
      </svg>
    </div>
  );
}

export function MaterialsAndSealingSection() {
  const [wetEndMode, setWetEndMode] = useState<WetEndMaterialMode>("metal");
  const [selectedSealId, setSelectedSealId] = useState<SealingOption["id"]>("expeller");

  const activeSeal =
    SEALING_OPTIONS.find((s) => s.id === selectedSealId) || SEALING_OPTIONS[2];

  return (
    <>
      {/* SECTION 9: WEAR LIFE AND MATERIAL TECHNOLOGY */}
      <section
        id="materials"
        className="relative py-24 sm:py-32 bg-[#050505] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
                <Layers className="w-3.5 h-3.5" />
                Wear Life & Metallurgy
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                DESIGNED FOR DEMANDING ABRASIVE CONDITIONS.
              </h2>
              <p className="text-base text-[#A6AFB8]">
                Compare interchangeable High Chrome hard-metal and Natural Rubber wet-end constructions engineered with extra-thick sections at known wear locations.
              </p>
            </div>

            {/* Interactive Material Switcher */}
            <div className="inline-flex p-1.5 rounded-full bg-[#0A0D12] border border-white/15 self-start">
              <button
                type="button"
                onClick={() => setWetEndMode("metal")}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  wetEndMode === "metal"
                    ? "bg-[#087BB5] text-white shadow-[0_0_20px_rgba(8,123,181,0.5)]"
                    : "text-[#A6AFB8] hover:text-white"
                }`}
              >
                Hard-Metal Wet End
              </button>
              <button
                type="button"
                onClick={() => setWetEndMode("rubber")}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wide transition-all ${
                  wetEndMode === "rubber"
                    ? "bg-[#087BB5] text-white shadow-[0_0_20px_rgba(8,123,181,0.5)]"
                    : "text-[#A6AFB8] hover:text-white"
                }`}
              >
                Rubber-Lined Wet End
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <OrionPumpScene
                cutaway={true}
                wetEndMaterial={wetEndMode}
                highlightComponent="wetEnds"
                cameraPosition={[2.4, 0.9, 3.05]}
                cameraTarget={[0.75, 0.15, 0]}
                rpmFactor={0.35}
                className="h-[360px] sm:h-[430px]"
              />
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="p-6 rounded-2xl bg-[#0A0D12] border border-white/10 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-display font-bold text-white">
                    Standard Materials of Construction
                  </h3>
                  <span className="text-xs font-mono text-[#00C8E8] uppercase">
                    {wetEndMode === "metal" ? "Metal Standard" : "Rubber Standard"}
                  </span>
                </div>

                <div className="divide-y divide-white/10">
                  {MATERIALS_OF_CONSTRUCTION.map((row) => (
                    <div
                      key={row.component}
                      className="py-2.5 flex items-center justify-between text-sm"
                    >
                      <span className="text-[#A6AFB8]">{row.component}</span>
                      <span className="font-mono font-medium text-white">
                        {wetEndMode === "metal" ? row.metalStandard : row.rubberStandard}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#071A2A]/70 border border-[#087BB5]/40 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#00C8E8] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-[#A6AFB8] leading-relaxed">
                  <strong className="text-white">Application-Dependent Selection:</strong> Neither High Chrome nor natural rubber is universally optimal for every duty. Final wet-end metallurgy or elastomer selection depends on particle size, slurry pH, temperature, and sharp-solids energy. Optional special materials are available on request.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: SEALING TECHNOLOGY */}
      <section
        id="sealing"
        className="relative py-24 sm:py-32 bg-[#0A0D12] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
              <Droplets className="w-3.5 h-3.5" />
              Shaft Sealing Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              ENGINEERED SEALING FOR DEMANDING APPLICATIONS.
            </h2>
            <p className="text-base text-[#A6AFB8]">
              Combined stuffing box geometry supports full flow, low flow, hydrodynamic expeller dry sealing, or cartridge slurry mechanical seals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* 4 Sealing Option Tabs */}
            <div className="lg:col-span-5 space-y-3">
              {SEALING_OPTIONS.map((opt, index) => {
                const active = opt.id === selectedSealId;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedSealId(opt.id)}
                    className={`w-full text-left p-5 rounded-2xl border transition-all duration-200 ${
                      active
                        ? "bg-[#071A2A] border-[#00C8E8] shadow-[0_0_25px_rgba(0,200,232,0.16)]"
                        : "bg-[#050505] border-white/10 hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-mono text-[#00C8E8]">
                        0{index + 1} · {opt.tagline.toUpperCase()}
                      </span>
                      <Shield className={`w-4 h-4 ${active ? "text-[#00C8E8]" : "text-white/30"}`} />
                    </div>
                    <div className="text-base sm:text-lg font-display font-bold text-white">
                      {opt.name}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Cutaway Schematic + Technical Details */}
            <div className="lg:col-span-7 space-y-5">
              <SealCutawayDiagram sealId={activeSeal.id} />

              <div className="p-6 rounded-2xl bg-[#050505] border border-white/10 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl font-display font-bold text-white">{activeSeal.name}</h3>
                  <span className="px-3 py-1 rounded-full bg-[#071A2A] border border-[#087BB5]/50 text-xs font-mono text-[#00C8E8]">
                    {activeSeal.tagline}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#00C8E8]">
                      Operating Principle
                    </div>
                    <p className="text-sm text-[#A6AFB8] leading-relaxed">{activeSeal.principle}</p>
                  </div>
                  <div className="space-y-1">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#00C8E8]">
                      Application Suitability
                    </div>
                    <p className="text-sm text-[#A6AFB8] leading-relaxed">{activeSeal.suitability}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap gap-2">
                  {activeSeal.keyParts.map((part) => (
                    <span
                      key={part}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-white/90"
                    >
                      {part}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
