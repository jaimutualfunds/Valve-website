"use client";

import React, { useMemo, useState } from "react";
import {
  PRODUCT_FAMILIES,
  PUMP_SPECIFICATIONS,
  MOTOR_ARRANGEMENTS,
  SUCTION_PIPING_COMPONENTS,
  type PumpModelSpec,
} from "@/data/orionPumpData";
import { ArrowRight, Check, Scale, Ruler, SlidersHorizontal, ArrowUpRight } from "lucide-react";

interface ProductFamilyAndSpecsProps {
  onRequestModelInfo?: (modelName: string) => void;
}

export function ProductFamilyAndSpecsSection({
  onRequestModelInfo,
}: ProductFamilyAndSpecsProps) {
  const [familyTab, setFamilyTab] = useState<"heavy-duty" | "mining-duty" | "specialty">(
    "heavy-duty"
  );
  const [specDuty, setSpecDuty] = useState<"Heavy Duty" | "Mining Duty">("Heavy Duty");
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [selectedModelName, setSelectedModelName] = useState<string>("HM150");
  const [compareModelName, setCompareModelName] = useState<string>("HR150");

  const activeFamily =
    PRODUCT_FAMILIES.find((g) => g.id === familyTab) || PRODUCT_FAMILIES[0];

  const filteredSpecs = useMemo(
    () => PUMP_SPECIFICATIONS.filter((s) => s.duty === specDuty),
    [specDuty]
  );

  const selectedModel: PumpModelSpec =
    PUMP_SPECIFICATIONS.find((s) => s.model === selectedModelName) || filteredSpecs[0];
  const compareModel: PumpModelSpec | undefined = PUMP_SPECIFICATIONS.find(
    (s) => s.model === compareModelName
  );

  const handleDutySwitch = (duty: "Heavy Duty" | "Mining Duty") => {
    setSpecDuty(duty);
    const first = PUMP_SPECIFICATIONS.find((s) => s.duty === duty);
    if (first) setSelectedModelName(first.model);
  };

  const formatDim = (mm: number, inch: number) =>
    unit === "metric" ? `${mm.toLocaleString()} mm` : `${inch}"`;

  const formatWeight = (kg: number | null, lbs: number | null) => {
    if (kg === null || lbs === null) return "Not specified";
    return unit === "metric" ? `${kg.toLocaleString()} kg` : `${lbs.toLocaleString()} lbs`;
  };

  return (
    <>
      {/* SECTION 13: PUMP PRODUCT FAMILY */}
      <section
        id="product-families"
        className="relative py-24 sm:py-32 bg-[#050505] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
                Modular Platform Architecture
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                THE ORION SERIES. MULTIPLE DUTY CONFIGURATIONS.
              </h2>
              <p className="text-base text-[#A6AFB8]">
                Select a duty family to explore hard-metal, rubber-lined, and specialty high-pressure, gravel, tunneling, and high-head pump builds.
              </p>
            </div>

            <div className="inline-flex flex-wrap p-1.5 rounded-2xl sm:rounded-full bg-[#0A0D12] border border-white/15 gap-1">
              {PRODUCT_FAMILIES.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setFamilyTab(g.id)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    familyTab === g.id
                      ? "bg-[#087BB5] text-white"
                      : "text-[#A6AFB8] hover:text-white"
                  }`}
                >
                  {g.category}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#0A0D12] border border-white/10">
              <div className="text-xs font-mono uppercase tracking-wider text-[#00C8E8] mb-1">
                {activeFamily.headline}
              </div>
              <p className="text-sm sm:text-base text-[#A6AFB8] max-w-3xl">
                {activeFamily.description}
              </p>
            </div>

            <div
              className={`grid grid-cols-1 ${
                activeFamily.families.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2"
              } gap-5`}
            >
              {activeFamily.families.map((fam) => (
                <div
                  key={fam.code}
                  className="p-7 rounded-3xl bg-[#0A0D12]/90 border border-white/10 hover:border-[#087BB5]/70 transition-all flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full bg-[#071A2A] border border-[#087BB5]/50 text-xs font-mono font-bold text-[#00C8E8]">
                        {fam.code}
                      </span>
                      <span className="text-xs font-mono text-[#A6AFB8]">{fam.lining}</span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-display font-bold text-white">
                        {fam.name}
                      </h3>
                      <div className="text-xs font-mono text-[#00C8E8] mt-1">{fam.sizeRange}</div>
                    </div>

                    <p className="text-sm text-[#A6AFB8] leading-relaxed">{fam.summary}</p>

                    <ul className="space-y-2 pt-2 border-t border-white/10">
                      {fam.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-white/90">
                          <Check className="w-4 h-4 text-[#00C8E8] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onRequestModelInfo?.(fam.name)}
                    className="self-start inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#00C8E8] hover:text-white transition-colors"
                  >
                    Enquire {fam.code} Configuration
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Motor Arrangements & Suction Connection Architecture (Brochure Page 8) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">
            <div className="p-6 sm:p-7 rounded-3xl bg-[#0A0D12] border border-white/10 space-y-4">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#00C8E8]">
                Available Motor Arrangements
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {MOTOR_ARRANGEMENTS.map((m) => (
                  <div key={m.name} className="p-4 rounded-xl bg-[#050505] border border-white/10">
                    <div className="text-sm font-semibold text-white mb-1">{m.name}</div>
                    <p className="text-xs text-[#A6AFB8] leading-relaxed">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-3xl bg-[#0A0D12] border border-white/10 space-y-4">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#00C8E8]">
                Suction Pump Connection Assembly
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SUCTION_PIPING_COMPONENTS.map((c) => (
                  <div key={c.step} className="p-3 rounded-xl bg-[#050505] border border-white/10 flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded bg-[#071A2A] text-[#00C8E8] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {c.step}
                    </span>
                    <div>
                      <div className="text-xs font-semibold text-white">{c.name}</div>
                      <p className="text-[11px] text-[#A6AFB8] leading-snug mt-0.5">{c.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 14: TECHNICAL SPECIFICATIONS EXPLORER */}
      <section
        id="specifications"
        className="relative py-24 sm:py-32 bg-[#0A0D12] border-t border-white/10"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-[#00C8E8]">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Verified Brochure Dimensions & Weights
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white">
                TECHNICAL SPECIFICATIONS.
              </h2>
              <p className="text-base text-[#A6AFB8]">
                Select any Orion Series model across Heavy Duty (HM/HR) and Mining Duty (MM/MR) frames, switch between Metric and Imperial units, and compare bare shaft pump weights.
              </p>
            </div>

            {/* Duty & Unit Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex p-1 rounded-full bg-[#050505] border border-white/15">
                {(["Heavy Duty", "Mining Duty"] as const).map((duty) => (
                  <button
                    key={duty}
                    type="button"
                    onClick={() => handleDutySwitch(duty)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      specDuty === duty
                        ? "bg-[#087BB5] text-white"
                        : "text-[#A6AFB8] hover:text-white"
                    }`}
                  >
                    {duty}
                  </button>
                ))}
              </div>

              <div className="inline-flex p-1 rounded-full bg-[#050505] border border-white/15">
                <button
                  type="button"
                  onClick={() => setUnit("metric")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                    unit === "metric"
                      ? "bg-[#00C8E8] text-[#050505] font-bold"
                      : "text-[#A6AFB8] hover:text-white"
                  }`}
                >
                  Metric (mm/kg)
                </button>
                <button
                  type="button"
                  onClick={() => setUnit("imperial")}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                    unit === "imperial"
                      ? "bg-[#00C8E8] text-[#050505] font-bold"
                      : "text-[#A6AFB8] hover:text-white"
                  }`}
                >
                  Imperial (in/lbs)
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Model Inspector + Side-by-Side Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 p-6 rounded-3xl bg-[#050505] border border-[#00C8E8]/40 space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#00C8E8]">
                    Selected Model
                  </span>
                  <h3 className="text-3xl font-display font-bold text-white">
                    {selectedModel.model}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#071A2A] border border-[#087BB5]/50 text-xs font-mono text-white">
                  {selectedModel.duty}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#0A0D12] border border-white/10">
                  <div className="text-[11px] font-mono text-[#A6AFB8]">INLET CONNECTION</div>
                  <div className="text-lg font-mono font-bold text-white mt-0.5">
                    {formatDim(selectedModel.inletMm, selectedModel.inletIn)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0A0D12] border border-white/10">
                  <div className="text-[11px] font-mono text-[#A6AFB8]">OUTLET CONNECTION</div>
                  <div className="text-lg font-mono font-bold text-white mt-0.5">
                    {formatDim(selectedModel.outletMm, selectedModel.outletIn)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0A0D12] border border-white/10">
                  <div className="text-[11px] font-mono text-[#A6AFB8] flex items-center gap-1">
                    <Ruler className="w-3 h-3 text-[#00C8E8]" /> H × L × W
                  </div>
                  <div className="text-sm font-mono font-bold text-white mt-1">
                    {formatDim(selectedModel.heightMm, selectedModel.heightIn)} ×{" "}
                    {formatDim(selectedModel.lengthMm, selectedModel.lengthIn)} ×{" "}
                    {formatDim(selectedModel.widthMm, selectedModel.widthIn)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#0A0D12] border border-white/10">
                  <div className="text-[11px] font-mono text-[#A6AFB8] flex items-center gap-1">
                    <Scale className="w-3 h-3 text-[#00C8E8]" /> BARE SHAFT WEIGHT*
                  </div>
                  <div className="text-xs font-mono text-white mt-1 space-y-0.5">
                    <div>
                      Double Adj:{" "}
                      <strong className="text-[#00C8E8]">
                        {formatWeight(selectedModel.doubleWeightKg, selectedModel.doubleWeightLbs)}
                      </strong>
                    </div>
                    <div>
                      Single Adj:{" "}
                      <strong>
                        {formatWeight(selectedModel.singleWeightKg, selectedModel.singleWeightLbs)}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {selectedModel.recessedVortexAvailable && (
                <div className="px-3.5 py-2 rounded-xl bg-[#071A2A]/70 border border-[#087BB5]/40 text-xs text-[#00C8E8] font-mono">
                  • Available with fully recessed induced vortex impeller
                </div>
              )}

              {selectedModel.weightNote && (
                <div className="px-3.5 py-2 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
                  Note: {selectedModel.weightNote}
                </div>
              )}

              {/* Compare Model Dropdown */}
              <div className="pt-2 border-t border-white/10 space-y-2">
                <label className="block text-[11px] font-mono uppercase tracking-wider text-[#A6AFB8]">
                  Compare Against Model
                </label>
                <div className="flex items-center gap-3">
                  <select
                    value={compareModelName}
                    onChange={(e) => setCompareModelName(e.target.value)}
                    aria-label="Compare against Orion pump model"
                    className="flex-1 bg-[#0A0D12] border border-white/15 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#00C8E8]"
                  >
                    {PUMP_SPECIFICATIONS.map((m) => (
                      <option key={m.model} value={m.model}>
                        {m.model} ({m.duty})
                      </option>
                    ))}
                  </select>
                </div>
                {compareModel && (
                  <div className="text-xs font-mono text-[#A6AFB8] flex flex-wrap justify-between gap-2 pt-1">
                    <span>
                      {compareModel.model}: {formatDim(compareModel.inletMm, compareModel.inletIn)} ×{" "}
                      {formatDim(compareModel.outletMm, compareModel.outletIn)}
                    </span>
                    <span>
                      Single Adj:{" "}
                      {formatWeight(compareModel.singleWeightKg, compareModel.singleWeightLbs)}
                    </span>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onRequestModelInfo?.(`Orion Series ${selectedModel.model}`)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#087BB5] hover:bg-[#00C8E8] hover:text-[#050505] text-white text-xs font-bold uppercase tracking-[0.14em] transition-all"
              >
                Request Model Information
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Complete Brochure Specification Table */}
            <div className="lg:col-span-7 rounded-3xl bg-[#050505] border border-white/10 overflow-hidden flex flex-col">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-[#071A2A]/80 border-b border-white/10 text-[11px] font-mono uppercase tracking-wider text-[#A6AFB8]">
                      <th className="py-3.5 px-4 text-white">Model</th>
                      <th className="py-3.5 px-3">Inlet</th>
                      <th className="py-3.5 px-3">Outlet</th>
                      <th className="py-3.5 px-3">H</th>
                      <th className="py-3.5 px-3">L</th>
                      <th className="py-3.5 px-3">W</th>
                      <th className="py-3.5 px-3">Double Adj. Weight*</th>
                      <th className="py-3.5 px-3">Single Adj. Weight*</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 font-mono">
                    {filteredSpecs.map((row) => {
                      const active = row.model === selectedModel.model;
                      return (
                        <tr
                          key={row.model}
                          onClick={() => setSelectedModelName(row.model)}
                          className={`cursor-pointer transition-colors ${
                            active
                              ? "bg-[#087BB5]/20 text-white"
                              : "hover:bg-white/[0.04] text-[#A6AFB8]"
                          }`}
                        >
                          <td className="py-3 px-4 font-bold text-white whitespace-nowrap">
                            {row.model}
                            {row.recessedVortexAvailable && (
                              <span className="ml-1.5 text-[#00C8E8]" title="Fully recessed induced vortex impeller available">
                                •
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">{formatDim(row.inletMm, row.inletIn)}</td>
                          <td className="py-3 px-3 whitespace-nowrap">{formatDim(row.outletMm, row.outletIn)}</td>
                          <td className="py-3 px-3 whitespace-nowrap">{formatDim(row.heightMm, row.heightIn)}</td>
                          <td className="py-3 px-3 whitespace-nowrap">{formatDim(row.lengthMm, row.lengthIn)}</td>
                          <td className="py-3 px-3 whitespace-nowrap">{formatDim(row.widthMm, row.widthIn)}</td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            {formatWeight(row.doubleWeightKg, row.doubleWeightLbs)}
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            {formatWeight(row.singleWeightKg, row.singleWeightLbs)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="px-4 py-3 bg-[#0A0D12]/90 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#A6AFB8]">
                <span>* Total weight = Bare shaft pump weight per brochure specification</span>
                <span>• Fully recessed induced vortex impeller available</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
