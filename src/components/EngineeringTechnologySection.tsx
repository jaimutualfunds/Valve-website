"use client";

import React, { useState } from "react";
import { ENGINEERING_FEATURES } from "@/data/orionPumpData";
import { OrionPumpScene } from "./three/OrionPumpScene";
import { Eye, Layers3 } from "lucide-react";

export function EngineeringTechnologySection() {
  const [selectedId, setSelectedId] = useState<number>(1);
  const [cutaway, setCutaway] = useState<boolean>(true);

  const activeFeature =
    ENGINEERING_FEATURES.find((f) => f.id === selectedId) || ENGINEERING_FEATURES[0];

  return (
    <section
      id="engineering"
      className="relative py-24 sm:py-32 bg-[#050505] border-t border-white/10 overflow-hidden"
    >
      <div className="absolute inset-0 tech-grid-bg opacity-30 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-block text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
              12-Point Mechanical Architecture
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              PRECISION IN EVERY COMPONENT.
            </h2>
            <p className="text-base text-[#A6AFB8]">
              Select any of the twelve documented Orion Series engineering features below to zoom the interactive 3D cutaway directly to that assembly.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCutaway((c) => !c)}
            className="self-start lg:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#071A2A] border border-[#087BB5]/60 hover:border-[#00C8E8] text-xs font-mono uppercase tracking-wider text-white transition-colors"
          >
            {cutaway ? <Layers3 className="w-4 h-4 text-[#00C8E8]" /> : <Eye className="w-4 h-4 text-[#00C8E8]" />}
            {cutaway ? "Cutaway View Active" : "Solid Casing View"}
          </button>
        </div>

        {/* Interactive 3D Explorer Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left 3D Stage + Active Feature Card */}
          <div className="lg:col-span-7 space-y-4">
            <OrionPumpScene
              cutaway={cutaway}
              highlightComponent={activeFeature.componentKey}
              cameraPosition={activeFeature.cameraPosition}
              cameraTarget={activeFeature.cameraTarget}
              rpmFactor={0.4}
              className="h-[380px] sm:h-[470px]"
            />

            <div className="p-6 rounded-2xl bg-[#0A0D12] border border-[#00C8E8]/35 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#00C8E8]">
                  FEATURE {String(activeFeature.id).padStart(2, "0")} / 12
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#087BB5]/20 border border-[#087BB5]/50 text-[11px] font-mono text-white">
                  3D Camera Locked
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                {activeFeature.title}
              </h3>
              <p className="text-sm sm:text-base text-[#A6AFB8] leading-relaxed">
                {activeFeature.description}
              </p>
              <div className="pt-2 border-t border-white/10 text-xs sm:text-sm text-white/90">
                <span className="font-mono text-[#00C8E8] mr-2">OPERATIONAL ADVANTAGE:</span>
                {activeFeature.advantage}
              </div>
            </div>
          </div>

          {/* Right 12-Feature Interactive Selector List */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {ENGINEERING_FEATURES.map((feat) => {
              const active = feat.id === selectedId;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => setSelectedId(feat.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl border transition-all duration-200 flex items-center justify-between gap-3 ${
                    active
                      ? "bg-[#071A2A] border-[#00C8E8] text-white shadow-[0_0_24px_rgba(0,200,232,0.16)]"
                      : "bg-[#0A0D12]/80 border-white/10 text-[#A6AFB8] hover:border-white/25 hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`w-6 h-6 rounded-md text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                        active
                          ? "bg-[#00C8E8] text-[#050505]"
                          : "bg-white/5 text-[#A6AFB8]"
                      }`}
                    >
                      {feat.id}
                    </span>
                    <span className="text-sm font-medium truncate">{feat.title}</span>
                  </div>
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      active ? "bg-[#00C8E8]" : "bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
