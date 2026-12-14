"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Crosshair, Play, RotateCcw, Sparkles, CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 145;
const FPS = 30;

interface TeardownStage {
  id: number;
  label: string;
  headline: string;
  subtext: string;
  startProgress: number;
  endProgress: number;
  frameRange: [number, number];
  highlights?: string[];
}

const STAGES: TeardownStage[] = [
  {
    id: 1,
    label: "STAGE 01 · FULLY ASSEMBLED",
    headline: "ENGINEERED FOR DEMANDING CONDITIONS.",
    subtext:
      "Three-quarter perspective of the Orion Series Horizontal Slurry Pump showing suction inlet entry and internal impeller rotation.",
    startProgress: 0,
    endProgress: 0.17,
    frameRange: [0, 23],
  },
  {
    id: 2,
    label: "STAGE 02 · INTERNAL REVEAL",
    headline: "PRECISION IN EVERY COMPONENT.",
    subtext:
      "Casing split reveals internal hydraulic geometry, wear-resistant volute surfaces, shaft arrangement, and bearing cartridge.",
    startProgress: 0.17,
    endProgress: 0.34,
    frameRange: [24, 48],
    highlights: [
      "Impeller",
      "Heavy-Duty Shaft",
      "Bearing Arrangement",
      "Sealing Assembly",
      "Volute Casing",
      "Wear-Resistant Liners",
    ],
  },
  {
    id: 3,
    label: "STAGE 03 · MECHANICAL DISASSEMBLY",
    headline: "DESIGNED WITH ENGINEERING PRECISION.",
    subtext:
      "Assemblies separate along the centerline following the exact 30 FPS mechanical teardown sequence.",
    startProgress: 0.34,
    endProgress: 0.62,
    frameRange: [49, 105],
  },
  {
    id: 4,
    label: "STAGE 04 · EXPLODED EXPLORATION",
    headline: "EVERY COMPONENT HAS A PURPOSE.",
    subtext:
      "Select any numbered assembly marker directly on the exploded view to inspect its mechanical role.",
    startProgress: 0.62,
    endProgress: 0.87,
    frameRange: [106, 144],
  },
  {
    id: 5,
    label: "STAGE 05 · FINAL PRODUCT REVEAL",
    headline: "ENGINEERED TO PERFORM.",
    subtext:
      "Smooth transition from exploded precision back to the fully assembled Orion Series industrial pump.",
    startProgress: 0.87,
    endProgress: 1.0,
    frameRange: [144, 144],
  },
];

interface ExplodedHotspot {
  id: number;
  name: string;
  xPercent: number;
  yPercent: number;
  summary: string;
  functionDetail: string;
}

// Coordinates aligned accurately to frame-145.webp 1920x1080 exploded assembly layout
const EXPLODED_HOTSPOTS: ExplodedHotspot[] = [
  {
    id: 1,
    name: "Front Suction Casing",
    xPercent: 83,
    yPercent: 58,
    summary: "Bolted front casing with split or slotted ANSI/metric suction flange.",
    functionDetail:
      "Guides incoming abrasive slurry evenly into the impeller eye while resisting inlet pressure and impact wear.",
  },
  {
    id: 2,
    name: "Wear Liner & Throatbush",
    xPercent: 69,
    yPercent: 52,
    summary: "Replaceable High Chrome or natural rubber front wear liner.",
    functionDetail:
      "Forms a precision running clearance with the front impeller face to minimize recirculation and extend wet-end life.",
  },
  {
    id: 3,
    name: "Impeller Assembly",
    xPercent: 59,
    yPercent: 52,
    summary: "Radial / mixed-flow High Chrome or rubber-molded slurry impeller.",
    functionDetail:
      "Transfers mechanical shaft torque into fluid kinetic energy and pressure with front and back expelling vanes.",
  },
  {
    id: 4,
    name: "Rear Volute Casing & Discharge",
    xPercent: 47,
    yPercent: 46,
    summary: "Heavy-wall volute chamber with top vertical discharge flange.",
    functionDetail:
      "Converts impeller velocity into steady discharge pressure with extra-thick metal at high-wear zones.",
  },
  {
    id: 5,
    name: "Shaft Sealing Assembly",
    xPercent: 36,
    yPercent: 48,
    summary: "Configurable expeller, full/low-flow packing, or slurry mechanical seal.",
    functionDetail:
      "Prevents slurry leakage along the rotating shaft while eliminating or minimizing gland flush dilution.",
  },
  {
    id: 6,
    name: "Heavy-Duty Shaft Assembly",
    xPercent: 25,
    yPercent: 46,
    summary: "Oversized carbon/alloy steel shaft with High Chrome shaft sleeve.",
    functionDetail:
      "Transmits high torque with reduced impeller overhang to minimize deflection and protect seal faces.",
  },
  {
    id: 7,
    name: "Bearing Cartridge & Housing",
    xPercent: 18,
    yPercent: 41,
    summary: "Self-contained sealed cartridge with heavy-duty taper roller bearings.",
    functionDetail:
      "Absorbs radial and axial hydraulic loads under double-sealed V-ring lip protection for extended bearing life.",
  },
  {
    id: 8,
    name: "Base Frame & Mounting Structure",
    xPercent: 44,
    yPercent: 82,
    summary: "Heavy structural steel pedestal and dual-rail mounting frame.",
    functionDetail:
      "Maintains rigid shaft-to-casing alignment and allows on-site front/back impeller clearance adjustment.",
  },
];

function getFramePath(indexZeroBased: number) {
  const num = String(Math.min(TOTAL_FRAMES, Math.max(1, indexZeroBased + 1))).padStart(3, "0");
  return `/frames/pump/frame-${num}.webp`;
}

export function PumpTeardownScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef<number>(0);

  const [progress, setProgress] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [selectedHotspot, setSelectedHotspot] = useState<ExplodedHotspot>(EXPLODED_HOTSPOTS[2]);
  const [loadedCount, setLoadedCount] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Draw frame to canvas with contain scaling & zero black-frame fallback
  const renderFrameToCanvas = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(frameIdx)));
    let img = imagesRef.current[clamped];

    // Fallback to nearest loaded frame if exact frame still buffering
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const down = clamped - offset;
        const up = clamped + offset;
        if (down >= 0 && imagesRef.current[down]?.complete && imagesRef.current[down]!.naturalWidth > 0) {
          img = imagesRef.current[down];
          break;
        }
        if (up < TOTAL_FRAMES && imagesRef.current[up]?.complete && imagesRef.current[up]!.naturalWidth > 0) {
          img = imagesRef.current[up];
          break;
        }
      }
    }

    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.floor(rect.width * dpr));
    const targetH = Math.max(1, Math.floor(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.fillStyle = "#050505";
    ctx.fillRect(0, 0, targetW, targetH);

    // Contain-fit preserving 16:9 pump aspect ratio without cropping any component
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = targetW / targetH;
    let drawW = targetW;
    let drawH = targetH;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasAspect > imgAspect) {
      drawH = targetH;
      drawW = drawH * imgAspect;
      offsetX = (targetW - drawW) / 2;
    } else {
      drawW = targetW;
      drawH = drawW / imgAspect;
      offsetY = (targetH - drawH) / 2;
    }

    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  }, []);

  // Preload anchor frames immediately, then stream remaining 30 FPS frames cleanly
  useEffect(() => {
    let cancelled = false;
    const anchorIndices = [0, 12, 24, 36, 48, 60, 75, 90, 105, 120, 135, 144];
    const order = [
      ...anchorIndices,
      ...Array.from({ length: TOTAL_FRAMES }, (_, i) => i).filter(
        (i) => !anchorIndices.includes(i)
      ),
    ];

    let cursor = 0;
    const concurrency = 6;

    const loadNext = () => {
      if (cancelled || cursor >= order.length) return;
      const idx = order[cursor++];
      const img = new Image();
      img.decoding = "async";
      img.src = getFramePath(idx);
      img.onload = () => {
        if (cancelled) return;
        imagesRef.current[idx] = img;
        setLoadedCount((c) => c + 1);
        if (idx === currentFrameRef.current || idx === 0) {
          renderFrameToCanvas(currentFrameRef.current);
        }
        loadNext();
      };
      img.onerror = () => {
        if (!cancelled) loadNext();
      };
    };

    for (let w = 0; w < concurrency; w++) {
      loadNext();
    }

    return () => {
      cancelled = true;
    };
  }, [renderFrameToCanvas]);

  // Respect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Resize observer to keep canvas sharp
  useEffect(() => {
    const handleResize = () => renderFrameToCanvas(currentFrameRef.current);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [renderFrameToCanvas]);

  // Map normalized scroll progress [0..1] to exact 5-stage 30 FPS frame timeline
  const mapProgressToFrame = useCallback((p: number) => {
    if (p <= 0.87) {
      const normalized = p / 0.87;
      return Math.round(normalized * (TOTAL_FRAMES - 1));
    }
    return TOTAL_FRAMES - 1;
  }, []);

  // GSAP ScrollTrigger pinning & bidirectional scrub
  useEffect(() => {
    if (reducedMotion || !containerRef.current || !stickyRef.current) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "+=4200",
        pin: stickyRef.current,
        scrub: 0.4,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);

          const stageIdx = STAGES.findIndex(
            (s, i) =>
              p >= s.startProgress && (p < s.endProgress || i === STAGES.length - 1)
          );
          if (stageIdx !== -1) setActiveStageIdx(stageIdx);

          const targetFrame = mapProgressToFrame(p);
          if (targetFrame !== currentFrameRef.current) {
            currentFrameRef.current = targetFrame;
            renderFrameToCanvas(targetFrame);
          }
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion, mapProgressToFrame, renderFrameToCanvas]);

  // Jump helper for manual stage pills or reduced-motion scrubbing
  const handleManualJump = (targetProgress: number) => {
    const frame = mapProgressToFrame(targetProgress);
    currentFrameRef.current = frame;
    setProgress(targetProgress);
    const stageIdx = STAGES.findIndex(
      (s, i) =>
        targetProgress >= s.startProgress &&
        (targetProgress < s.endProgress || i === STAGES.length - 1)
    );
    if (stageIdx !== -1) setActiveStageIdx(stageIdx);
    renderFrameToCanvas(frame);

    if (!reducedMotion && containerRef.current) {
      const st = ScrollTrigger.getAll().find((t) => t.trigger === containerRef.current);
      if (st) {
        const y = st.start + (st.end - st.start) * targetProgress;
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }
  };

  const activeStage = STAGES[activeStageIdx] || STAGES[0];
  const currentFrameDisplay = mapProgressToFrame(progress) + 1;
  const currentTimeSeconds = ((currentFrameDisplay - 1) / FPS).toFixed(2);
  const stage5Opacity = progress > 0.87 ? Math.min(1, (progress - 0.87) / 0.1) : 0;
  const isExplodedStage = activeStage.id === 4;

  return (
    <section
      id="teardown"
      ref={containerRef}
      className="relative bg-[#050505] border-t border-white/10"
    >
      <div
        ref={stickyRef}
        className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-[#050505]"
      >
        {/* Subtle technical grid and radial studio lighting */}
        <div className="absolute inset-0 tech-grid-bg opacity-35 pointer-events-none" />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 55% at 50% 52%, rgba(8,123,181,0.16) 0%, rgba(5,5,5,0.94) 78%)",
          }}
        />

        {/* Top HUD Header */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 pt-20 sm:pt-24 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#00C8E8]">
              <span className="w-2 h-2 rounded-full bg-[#00C8E8]" />
              {activeStage.label}
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
              {activeStage.headline}
            </h2>
          </div>

          {/* Real 30 FPS Frame & Buffer Telemetry */}
          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-[#0A0D12]/85 border border-white/10 backdrop-blur-md text-[11px] font-mono text-[#A6AFB8] flex items-center gap-3">
              <span>
                FRAME{" "}
                <strong className="text-white">
                  {String(currentFrameDisplay).padStart(3, "0")}
                </strong>
                /{TOTAL_FRAMES}
              </span>
              <span className="text-white/20">|</span>
              <span>
                <strong className="text-[#00C8E8]">30 FPS</strong> ({currentTimeSeconds}s)
              </span>
              <span className="hidden sm:inline text-white/20">|</span>
              <span className="hidden sm:inline text-emerald-400">
                {loadedCount === TOTAL_FRAMES ? "SYNC READY" : `BUFFER ${Math.round((loadedCount / TOTAL_FRAMES) * 100)}%`}
              </span>
            </div>
          </div>
        </div>

        {/* Center Dominant Animation Stage (65–75% visual focus) */}
        <div className="relative z-10 flex-1 flex items-center justify-center w-full max-w-7xl mx-auto px-4 sm:px-8 py-3">
          <div className="relative w-full aspect-video max-h-[68vh] rounded-3xl overflow-hidden border border-white/10 bg-[#050505] shadow-[0_30px_100px_rgba(0,0,0,0.85)]">
            {/* Poster Fallback underneath canvas */}
            <img
              src="/images/teardown-poster.webp"
              alt="Orion Series Horizontal Slurry Pump 30 FPS Teardown Poster"
              className="absolute inset-0 w-full h-full object-contain pointer-events-none opacity-60"
            />

            {/* Primary 30 FPS HTML5 Canvas */}
            <canvas
              ref={canvasRef}
              className="relative z-10 w-full h-full block"
              aria-label="Scroll-controlled 30 FPS 3D pump teardown animation"
            />

            {/* Stage 5 Smooth Crossfade to Clean Assembled Hero Visual (No Fabricated Reassembly Frames) */}
            <div
              className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-300 flex items-center justify-center bg-[#050505]"
              style={{ opacity: stage5Opacity }}
            >
              <img
                src="/images/orion-pump-hero.webp"
                alt="Fully Assembled Orion Series Horizontal Slurry Pump"
                className="w-full h-full object-contain"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-70" />
              <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#071A2A]/90 border border-[#00C8E8]/50 backdrop-blur-md">
                <CheckCircle2 className="w-4 h-4 text-[#00C8E8]" />
                <span className="text-xs font-mono tracking-wider text-white uppercase">
                  Orion Series · Full Assembly Verified
                </span>
              </div>
            </div>

            {/* Subtle Edge Vignette & Clean Bottom-Right Studio Badge */}
            <div
              className="absolute inset-0 z-20 pointer-events-none"
              style={{
                background:
                  "radial-gradient(circle at 50% 50%, transparent 62%, rgba(5,5,5,0.65) 100%)",
              }}
            />
            <div className="absolute bottom-3 right-3 z-20 px-3 py-1.5 rounded-lg bg-[#050505]/95 border border-white/10 text-[10px] font-mono tracking-[0.18em] text-[#A6AFB8] pointer-events-none">
              ORION SERIES · CAD SEQUENCE
            </div>

            {/* Stage 4 Interactive Exploded Hotspots */}
            {isExplodedStage && (
              <div className="absolute inset-0 z-30">
                {EXPLODED_HOTSPOTS.map((spot) => {
                  const isSelected = selectedHotspot.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => setSelectedHotspot(spot)}
                      style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 group focus:outline-none transition-transform duration-200 ${
                        isSelected ? "scale-115 z-20" : "hover:scale-110 z-10"
                      }`}
                      aria-label={`Inspect ${spot.name}`}
                    >
                      <span
                        className={`flex items-center justify-center w-7 h-7 sm:w-8 sm:h-8 rounded-full text-xs font-mono font-bold transition-all ${
                          isSelected
                            ? "bg-[#00C8E8] text-[#050505] ring-4 ring-[#00C8E8]/35 shadow-[0_0_24px_#00C8E8]"
                            : "bg-[#071A2A]/90 text-white border border-[#00C8E8]/60 hover:bg-[#087BB5]"
                        }`}
                      >
                        {spot.id}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Stage 2 Supporting Technical Callouts Overlay */}
            {activeStage.highlights && (
              <div className="hidden md:flex absolute top-4 left-4 z-30 flex-wrap gap-2 max-w-md pointer-events-none">
                {activeStage.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md bg-[#050505]/80 border border-[#00C8E8]/30 text-[11px] font-mono text-[#00C8E8] backdrop-blur-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Storytelling & Controls Bar */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8 pb-6 sm:pb-8 space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            {/* Stage Description or Active Stage 4 Component Inspector */}
            <div className="lg:col-span-7">
              {isExplodedStage ? (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#0A0D12]/95 border border-[#00C8E8]/40 backdrop-blur-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#00C8E8]">
                      <Crosshair className="w-3.5 h-3.5" />
                      <span>
                        ASSEMBLY 0{selectedHotspot.id} · {selectedHotspot.name.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-white">{selectedHotspot.summary}</p>
                    <p className="text-xs text-[#A6AFB8]">{selectedHotspot.functionDetail}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 shrink-0 max-w-xs">
                    {EXPLODED_HOTSPOTS.map((h) => (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setSelectedHotspot(h)}
                        className={`px-2 py-1 rounded text-[11px] font-mono transition-colors ${
                          selectedHotspot.id === h.id
                            ? "bg-[#00C8E8] text-[#050505] font-bold"
                            : "bg-white/5 text-[#A6AFB8] hover:text-white border border-white/10"
                        }`}
                      >
                        0{h.id}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-[#0A0D12]/80 border border-white/10 backdrop-blur-md">
                  <p className="text-sm sm:text-base text-[#A6AFB8] leading-relaxed">
                    {activeStage.subtext}
                  </p>
                </div>
              )}
            </div>

            {/* Stage Selector Pills & Reduced Motion Scrubber */}
            <div className="lg:col-span-5 flex flex-col gap-2.5">
              <div className="flex flex-wrap items-center gap-1.5 justify-start lg:justify-end">
                {STAGES.map((stage, idx) => {
                  const active = activeStage.id === stage.id;
                  return (
                    <button
                      key={stage.id}
                      type="button"
                      onClick={() =>
                        handleManualJump(
                          stage.id === 4 ? 0.78 : stage.id === 5 ? 0.96 : stage.startProgress + 0.03
                        )
                      }
                      className={`px-3 py-1.5 rounded-full text-[11px] font-mono transition-all ${
                        active
                          ? "bg-[#087BB5] text-white border border-[#00C8E8]"
                          : "bg-white/5 text-[#A6AFB8] hover:text-white border border-white/10"
                      }`}
                    >
                      0{stage.id}
                    </button>
                  );
                })}
                {reducedMotion && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#00C8E8] ml-2">
                    <Sparkles className="w-3 h-3" /> Reduced Motion Mode
                  </span>
                )}
              </div>

              {/* Scroll / Frame Progress Bar */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleManualJump(0)}
                  title="Reset to Stage 1"
                  className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-[#A6AFB8] hover:text-white"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <input
                  type="range"
                  min={0}
                  max={1000}
                  value={Math.round(progress * 1000)}
                  onChange={(e) => handleManualJump(Number(e.target.value) / 1000)}
                  aria-label="Scrub pump teardown timeline"
                  className="w-full accent-[#00C8E8] cursor-pointer h-1.5 bg-white/10 rounded-full"
                />
                <button
                  type="button"
                  onClick={() => handleManualJump(0.78)}
                  title="Jump to Exploded View"
                  className="p-1.5 rounded-lg bg-[#071A2A] border border-[#087BB5]/50 text-[#00C8E8] hover:border-[#00C8E8]"
                >
                  <Play className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
