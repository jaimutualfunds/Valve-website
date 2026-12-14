"use client";

import React, { useState } from "react";
import { IMPELLER_CONFIGURATIONS, type ImpellerConfig } from "@/data/orionPumpData";
import { OrionPumpScene, type MaintenanceAnimationMode } from "./three/OrionPumpScene";
import { Cog, Wrench, ArrowLeftRight, CheckCircle2 } from "lucide-react";

const MAINTENANCE_MODES: {
  id: MaintenanceAnimationMode;
  badge: string;
  title: string;
  description: string;
  steps: string[];
}[] = [
  {
    id: "back-pullout",
    badge: "Routine Inspection",
    title: "Back Pull-Out Design",
    description:
      "For normal routine inspection or repair, the bearing frame and rotating element can be removed as a single unit without disturbing suction or discharge piping.",
    steps: [
      "Unbolt bearing frame from rear casing flange",
      "Slide bearing cartridge, shaft, and impeller assembly rearward as one unit",
      "Inspect and renew impeller or gland seal components rapidly",
    ],
  },
  {
    id: "front-pullout",
    badge: "Casing Renewal",
    title: "Front Pull-Out Design",
    description:
      "For casing-only renewal, or when rear pull-out clearance is restricted on site, the front pull-out feature removes the front casing after pipework disconnection.",
    steps: [
      "Disconnect suction pipework or compensator",
      "Unbolt front casing half from rear volute housing",
      "Slide front casing forward for direct wet-end and liner access",
    ],
  },
  {
    id: "double-adjust-1",
    badge: "Double Adjustment · Step 1",
    title: "Adjust Impeller Back-Side Clearance",
    description:
      "Impeller back clearance and centrifugal seal clearance are restored by adjusting the screw on the bearing cylinder housing.",
    steps: [
      "Turn adjustment screw on bearing cylinder housing",
      "Bearing cylinder, shaft, and impeller translate rearward together",
      "Closes impeller back clearance and restores centrifugal seal gap on site",
    ],
  },
  {
    id: "double-adjust-2",
    badge: "Double Adjustment · Step 2",
    title: "Adjust Impeller Front-Side Clearance",
    description:
      "Impeller front clearance is closed by removing casing half-shims and retightening casing bolts—also serving as a built-in visual wear indicator.",
    steps: [
      "Remove calibrated casing half-shims between frame and casing",
      "Retighten casing bolts to advance the entire power frame forward",
      "Once all shims are removed, pump can still operate as a single-adjust build",
    ],
  },
];

export function ImpellerAndMaintenanceSection() {
  const [selectedImpellerId, setSelectedImpellerId] =
    useState<ImpellerConfig["id"]>("closed");
  const [maintenanceMode, setMaintenanceMode] =
    useState<MaintenanceAnimationMode>("back-pullout");

  const activeImpeller =
    IMPELLER_CONFIGURATIONS.find((c) => c.id === selectedImpellerId) ||
    IMPELLER_CONFIGURATIONS[0];
  const activeMaint =
    MAINTENANCE_MODES.find((m) => m.id === maintenanceMode) || MAINTENANCE_MODES[0];

  return (
    <>
      {/* SECTION 11: IMPELLER CONFIGURATION EXPLORER */}
      <section
        id="impellers"
        className="relative py-24 sm:py-32 bg-[#050505] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
              <Cog className="w-3.5 h-3.5" />
              Hydraulic Impeller Geometries
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              HYDRAULIC CONFIGURATIONS. APPLICATION-DRIVEN DESIGN.
            </h2>
            <p className="text-base text-[#A6AFB8]">
              Switch between the three brochure-documented impeller geometries to inspect their axial recess position and illustrative flow behavior.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {IMPELLER_CONFIGURATIONS.map((cfg) => {
              const active = cfg.id === selectedImpellerId;
              return (
                <button
                  key={cfg.id}
                  type="button"
                  onClick={() => setSelectedImpellerId(cfg.id)}
                  className={`p-5 rounded-2xl border text-left transition-all ${
                    active
                      ? "bg-[#071A2A] border-[#00C8E8] shadow-[0_0_24px_rgba(0,200,232,0.16)]"
                      : "bg-[#0A0D12] border-white/10 hover:border-white/25"
                  }`}
                >
                  <div className="text-xs font-mono text-[#00C8E8] mb-1">
                    {cfg.subtitle}
                  </div>
                  <div className="text-base sm:text-lg font-display font-bold text-white">
                    {cfg.name}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <OrionPumpScene
                cutaway={true}
                impellerVariant={selectedImpellerId}
                showFlow={true}
                rpmFactor={0.95}
                highlightComponent="impeller"
                cameraPosition={[2.25, 0.75, 2.85]}
                cameraTarget={[0.8, 0.15, 0]}
                className="h-[380px] sm:h-[450px]"
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-[#0A0D12] border border-white/10 space-y-5">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#00C8E8]">
                  Selected Configuration
                </span>
                <h3 className="text-2xl font-display font-bold text-white mt-1">
                  {activeImpeller.name}
                </h3>
                <p className="text-sm text-[#A6AFB8] mt-2 leading-relaxed">
                  {activeImpeller.description}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#050505] border border-white/10 space-y-1.5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#00C8E8]">
                  Illustrative Flow Profile
                </div>
                <p className="text-sm text-white/90 leading-relaxed">
                  {activeImpeller.hydraulicBehavior}
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#A6AFB8]">
                  Application Focus
                </div>
                <p className="text-sm text-[#A6AFB8]">{activeImpeller.applicationFocus}</p>
                <ul className="space-y-1.5 pt-2">
                  {activeImpeller.flowCharacteristics.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs sm:text-sm text-white">
                      <CheckCircle2 className="w-4 h-4 text-[#00C8E8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: MAINTENANCE AND SERVICEABILITY */}
      <section
        id="maintenance"
        className="relative py-24 sm:py-32 bg-[#0A0D12] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
              <Wrench className="w-3.5 h-3.5" />
              Serviceability & Clearance Adjustment
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              ENGINEERED FOR EASIER MAINTENANCE.
            </h2>
            <p className="text-base text-[#A6AFB8]">
              Inspect the animated mechanical kinematics for Back Pull-Out, Front Pull-Out, and on-site Double Adjustment clearance restoration.
            </p>
          </div>

          {/* 4 Animated Maintenance Sequences */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {MAINTENANCE_MODES.map((m) => {
              const active = m.id === maintenanceMode;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMaintenanceMode(m.id)}
                  className={`p-4 rounded-2xl border text-left transition-all ${
                    active
                      ? "bg-[#071A2A] border-[#00C8E8] text-white"
                      : "bg-[#050505] border-white/10 text-[#A6AFB8] hover:text-white hover:border-white/25"
                  }`}
                >
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#00C8E8] mb-1">
                    {m.badge}
                  </div>
                  <div className="text-sm font-semibold text-white">{m.title}</div>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <OrionPumpScene
                cutaway={true}
                maintenanceMode={maintenanceMode}
                highlightComponent={
                  maintenanceMode.startsWith("double") ? "adjustment" : null
                }
                cameraPosition={[0.4, 1.3, 4.15]}
                cameraTarget={[0.05, 0.05, 0]}
                rpmFactor={0}
                className="h-[380px] sm:h-[450px]"
              />
            </div>

            <div className="lg:col-span-5 p-6 sm:p-7 rounded-2xl bg-[#050505] border border-white/10 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#00C8E8]">
                <ArrowLeftRight className="w-4 h-4" />
                <span>{activeMaint.badge}</span>
              </div>
              <h3 className="text-2xl font-display font-bold text-white">
                {activeMaint.title}
              </h3>
              <p className="text-sm sm:text-base text-[#A6AFB8] leading-relaxed">
                {activeMaint.description}
              </p>
              <div className="space-y-3 pt-2 border-t border-white/10">
                {activeMaint.steps.map((step, i) => (
                  <div key={step} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#071A2A] border border-[#087BB5]/60 text-[#00C8E8] text-xs font-mono font-bold flex items-center justify-center shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-sm text-white/90">{step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
