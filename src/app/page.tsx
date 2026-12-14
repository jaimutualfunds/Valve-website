"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { OrionOverviewSection } from "@/components/OrionOverviewSection";
import { PumpTeardownScroll } from "@/components/PumpTeardownScroll";
import { EngineeringTechnologySection } from "@/components/EngineeringTechnologySection";
import { HydraulicFlowSection } from "@/components/HydraulicFlowSection";
import { MaterialsAndSealingSection } from "@/components/MaterialsAndSealingSection";
import { ImpellerAndMaintenanceSection } from "@/components/ImpellerAndMaintenanceSection";
import { IndustriesAndServicesSection } from "@/components/IndustriesAndServicesSection";
import { AboutAndContactSection } from "@/components/AboutAndContactSection";
import { FinalBrandAndFooter } from "@/components/FinalBrandAndFooter";

export default function HomePage() {
  const [prefillRequirement, setPrefillRequirement] = useState<string | undefined>(undefined);
  const [prefillNote, setPrefillNote] = useState<string | undefined>(undefined);

  const jumpToContactWithPrefill = (category: string, note?: string) => {
    setPrefillRequirement(category);
    if (note) setPrefillNote(note);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar />

      <main>
        {/* 4. Homepage Hero */}
        <HeroSection />

        {/* 5. Flagship Product – Orion Series Overview */}
        <OrionOverviewSection />

        {/* 6. Central Feature – Scroll-Controlled 30 FPS 145-Frame Pump Teardown */}
        <PumpTeardownScroll />

        {/* 7. Engineering Technology (12-Feature 3D Camera Explorer) */}
        <EngineeringTechnologySection />

        {/* 8. Hydraulic Flow Visualization */}
        <HydraulicFlowSection />

        {/* 9 & 10. Wear Life / Material Technology + Sealing Technology */}
        <MaterialsAndSealingSection />

        {/* 11 & 12. Impeller Configuration Explorer + Maintenance & Serviceability */}
        <ImpellerAndMaintenanceSection />

        {/* 15 & 16. Industries We Serve + Flomech Services */}
        <IndustriesAndServicesSection
          onSelectService={(category) => jumpToContactWithPrefill(category)}
        />

        {/* 17 & 18. About Flomech + Contact & Lead Generation */}
        <AboutAndContactSection
          prefillRequirement={prefillRequirement}
          prefillNote={prefillNote}
        />
      </main>

      {/* 19. Final Cinematic Brand Experience & Corporate Footer */}
      <FinalBrandAndFooter />
    </div>
  );
}
