"use client";

import React, { useState } from "react";
import { OrionPumpScene } from "./three/OrionPumpScene";
import { Activity, Info, Gauge } from "lucide-react";

const FLOW_STAGES = [
  {
    step: "01",
    title: "Suction Inlet Entry",
    desc: "Slurry enters axially through the flanged suction inlet and throatbush into the low-turbulence impeller eye.",
  },
  {
    step: "02",
    title: "Impeller Vane Acceleration",
    desc: "Rotating radial and mixed-flow vanes impart angular and radial velocity to the slurry without shocking the inlet stream.",
  },
  {
    step: "03",
    title: "Volute Energy Conversion",
    desc: "Gradually expanding volute geometry converts fluid kinetic energy into discharge pressure with balanced wear distribution.",
  },
  {
    step: "04",
    title: "Vertical Discharge Outlet",
    desc: "Pressurized slurry exits cleanly through the vertical flanged discharge nozzle into plant piping.",
  },
];

export function HydraulicFlowSection() {
  const [rpmFactor, setRpmFactor] = useState(1.0);

  return (
    <section
      id="hydraulic-flow"
      className="relative py-24 sm:py-32 bg-[#0A0D12] border-t border-white/10 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
              <Activity className="w-3.5 h-3.5" />
              Internal Cutaway Streamlines
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
              WHERE ENGINEERING MEETS FLUID DYNAMICS.
            </h2>
            <p className="text-base text-[#A6AFB8]">
              Explore how the rotating Orion Series impeller accelerates slurry from the axial suction inlet through the matched volute casing toward the discharge outlet.
            </p>
          </div>

          <div className="px-4 py-2.5 rounded-xl bg-[#071A2A]/90 border border-[#00C8E8]/35 flex items-center gap-2.5 text-xs font-mono text-[#A6AFB8]">
            <Info className="w-4 h-4 text-[#00C8E8] shrink-0" />
            <span>Illustrative Hydraulic Flow Visualization (Not Measured CFD Results)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <OrionPumpScene
              cutaway={true}
              showFlow={true}
              rpmFactor={rpmFactor}
              highlightComponent="impeller"
              cameraPosition={[2.6, 1.05, 3.35]}
              cameraTarget={[0.65, 0.25, 0]}
              className="h-[400px] sm:h-[500px]"
            />

            {/* Synchronized Rotation & Flow Speed Control */}
            <div className="p-4 rounded-2xl bg-[#050505] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-white">
                <Gauge className="w-4 h-4 text-[#00C8E8]" />
                <span>Synchronized Impeller & Streamline Speed</span>
              </div>
              <div className="flex items-center gap-3 w-full sm:w-72">
                <span className="text-xs font-mono text-[#A6AFB8]">Slow</span>
                <input
                  type="range"
                  min={0.35}
                  max={2.2}
                  step={0.05}
                  value={rpmFactor}
                  onChange={(e) => setRpmFactor(Number(e.target.value))}
                  aria-label="Adjust impeller and flow animation speed"
                  className="w-full accent-[#00C8E8] cursor-pointer"
                />
                <span className="text-xs font-mono text-[#00C8E8] w-12 text-right">
                  {rpmFactor.toFixed(1)}x
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-3">
            {FLOW_STAGES.map((stage) => (
              <div
                key={stage.step}
                className="p-5 rounded-2xl bg-[#050505] border border-white/10 hover:border-[#087BB5]/60 transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#071A2A] text-[#00C8E8] border border-[#087BB5]/40">
                    {stage.step}
                  </span>
                  <h3 className="text-base font-semibold text-white">{stage.title}</h3>
                </div>
                <p className="text-sm text-[#A6AFB8] leading-relaxed">{stage.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
