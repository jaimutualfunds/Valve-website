"use client";

import React from "react";
import { FlomechLogo } from "./FlomechLogo";
import { OrionPumpScene } from "./three/OrionPumpScene";
import { FLOMECH_COMPANY, FLOMECH_SERVICES } from "@/data/flomechData";
import { ArrowRight } from "lucide-react";

export function FinalBrandAndFooter() {
  return (
    <footer className="relative bg-[#050505] border-t border-white/10 overflow-hidden">
      {/* SECTION 19: FINAL CINEMATIC BRAND EXPERIENCE */}
      <div className="relative py-24 sm:py-32">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 50% 42%, rgba(8,123,181,0.18) 0%, rgba(5,5,5,0.98) 78%)",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 space-y-12 text-center">
          <div className="max-w-4xl mx-auto">
            <OrionPumpScene
              cutaway={false}
              autoRotate={true}
              rpmFactor={0.6}
              cameraPosition={[3.0, 1.4, 3.8]}
              cameraTarget={[0.05, 0.05, 0]}
              className="h-[340px] sm:h-[420px]"
            />
          </div>

          <div className="space-y-5 max-w-3xl mx-auto flex flex-col items-center">
            <FlomechLogo size="lg" showTagline={true} />
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              YOUR PARTNER IN ENGINEERED SOLUTIONS.
            </h2>
            <p className="text-base sm:text-lg text-[#A6AFB8] max-w-2xl">
              Bringing engineering expertise, reliable products, and industrial solutions together.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#050505] hover:bg-[#00C8E8] text-xs sm:text-sm font-bold uppercase tracking-[0.12em] transition-all"
              >
                Connect With Flomech
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-white/20 text-white hover:border-[#00C8E8] text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] transition-all"
              >
                Explore Our Solutions
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Corporate Footer */}
      <div className="border-t border-white/10 bg-[#0A0D12]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
          <div className="space-y-4">
            <FlomechLogo size="sm" />
            <p className="text-xs text-[#A6AFB8] leading-relaxed">
              Flomech Engineered Solutions delivers innovative, high-quality control valves, pumping systems, instrumentation, and spare parts tailored for process industries.
            </p>
          </div>

          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-white mb-4">
              Navigation
            </div>
            <ul className="space-y-2 text-xs text-[#A6AFB8]">
              <li><a href="#home" className="hover:text-[#00C8E8]">Home</a></li>
              <li><a href="#about" className="hover:text-[#00C8E8]">About Us</a></li>
              <li><a href="#teardown" className="hover:text-[#00C8E8]">Orion Series 30 FPS Teardown</a></li>
              <li><a href="#engineering" className="hover:text-[#00C8E8]">Engineering Technology</a></li>
              <li><a href="#contact" className="hover:text-[#00C8E8]">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-white mb-4">
              Our Services
            </div>
            <ul className="space-y-2 text-xs text-[#A6AFB8]">
              {FLOMECH_SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-[#00C8E8]">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 text-xs text-[#A6AFB8]">
            <div className="text-xs font-mono uppercase tracking-wider text-white">
              Coimbatore Headquarters
            </div>
            <div>
              <strong className="text-white block">Corporate Office:</strong>
              {FLOMECH_COMPANY.contact.corporateOffice.addressLines.join(" ")}
            </div>
            <div>
              <strong className="text-white block">Warehouse:</strong>
              {FLOMECH_COMPANY.contact.warehouse.addressLines.join(" ")}
            </div>
            <div>
              Phone: <span className="text-white">{FLOMECH_COMPANY.contact.phone}</span>
              <br />
              Email: <span className="text-[#00C8E8]">{FLOMECH_COMPANY.contact.email}</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 px-5 sm:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#A6AFB8]">
          <span>© 2026 Flomech Engineered Solutions. All Rights Reserved.</span>
          <span className="font-mono text-[11px]">FLOMECH · ENGINEERED SOLUTIONS.</span>
        </div>
      </div>
    </footer>
  );
}
