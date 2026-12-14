export interface EngineeringFeature {
  id: number;
  title: string;
  shortLabel: string;
  description: string;
  advantage: string;
  componentKey:
    | "seal"
    | "casing"
    | "impeller"
    | "flanges"
    | "expeller"
    | "wearCasting"
    | "wetEnds"
    | "adjustment"
    | "shaft"
    | "lipSeal"
    | "bearings"
    | "optionalBearings";
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
}

export const ENGINEERING_FEATURES: EngineeringFeature[] = [
  {
    id: 1,
    title: "Centrifugal Seal Arrangement",
    shortLabel: "Centrifugal Seal",
    description:
      "The expeller generates a high head and works in conjunction with expelling back vanes of the impeller to provide a highly effective seal against positive inlet heads without gland leakage.",
    advantage:
      "Abrasion-resistant materials ensure wear life equivalent to the pump, while three rings of grease-lubricating packing seal the pump while stationary.",
    componentKey: "seal",
    cameraPosition: [0.2, 0.9, 3.1],
    cameraTarget: [-0.25, 0.1, 0],
  },
  {
    id: 2,
    title: "Even Wear Design",
    shortLabel: "Even Wear Design",
    description:
      "Case and impeller are hydraulically matched for minimum turbulence, producing longer and more equally distributed wear across both casing and impeller surfaces.",
    advantage:
      "Eliminates localized erosion hotspots and extends service intervals across continuous slurry duty.",
    componentKey: "casing",
    cameraPosition: [2.4, 1.1, 3.4],
    cameraTarget: [0.85, 0.15, 0],
  },
  {
    id: 3,
    title: "Impeller Design",
    shortLabel: "Impeller Geometry",
    description:
      "Radial or partial mixed-flow main vanes reduce hydraulic shock losses at the suction eye. Large diameters and strategic mass distribution permit high head and performance at slow speeds.",
    advantage:
      "Delivers high hydraulic efficiency and reduced peripheral velocity without sacrificing head.",
    componentKey: "impeller",
    cameraPosition: [2.1, 0.7, 2.8],
    cameraTarget: [0.85, 0.15, 0],
  },
  {
    id: 4,
    title: "ANSI / Metric Flanges as Required",
    shortLabel: "ANSI / Metric Flanges",
    description:
      "Suction and discharge flanges are split on all HM and MM pumps for optional flange configurations, ease of pipe connection, and alignment. Rubber-lined pumps feature slotted flanges.",
    advantage:
      "Seamless bolt-up compatibility with both metric and ANSI piping standards.",
    componentKey: "flanges",
    cameraPosition: [3.2, 1.3, 2.4],
    cameraTarget: [1.35, 0.2, 0],
  },
  {
    id: 5,
    title: "Front and Back Expeller Vanes",
    shortLabel: "Expeller Vanes",
    description:
      "Optional double adjustment feature permits the use of narrow expelling vanes, greatly reducing internal re-circulation with minimal energy consumption.",
    advantage:
      "Maintains high volumetric efficiency and protects shaft sealing zones from abrasive solids.",
    componentKey: "expeller",
    cameraPosition: [1.6, 0.4, 2.6],
    cameraTarget: [0.75, 0.1, 0],
  },
  {
    id: 6,
    title: "Wear-Resistant Castings",
    shortLabel: "Wear Castings",
    description:
      "Strict metallurgical control and casting integrity with extra-thick metal sections engineered at known areas of severe abrasive wear.",
    advantage:
      "Maximizes structural durability under high-concentration mineral and industrial slurries.",
    componentKey: "wearCasting",
    cameraPosition: [2.6, -0.4, 3.2],
    cameraTarget: [0.9, -0.1, 0],
  },
  {
    id: 7,
    title: "Hard-Metal & Rubber-Lined Wet Ends",
    shortLabel: "Interchangeable Wet Ends",
    description:
      "Both High Chrome hard-metal and Natural Rubber lined wet ends are engineered on a common mechanical platform for full component interchangeability.",
    advantage:
      "Allows operators to tailor wear-part metallurgy or elastomer selection to each pumping duty.",
    componentKey: "wetEnds",
    cameraPosition: [2.2, 0.8, 3.0],
    cameraTarget: [0.95, 0.1, 0],
  },
  {
    id: 8,
    title: "Impeller Wear Clearance Adjustment",
    shortLabel: "Wear Clearance",
    description:
      "Closing front impeller running clearances restores optimum continuous performance on installed pumps without disassembly. Optional double adjustment frames adjust both front and back clearances.",
    advantage:
      "Extends wet-end wear life and preserves best-efficiency-point hydraulics in minutes on site.",
    componentKey: "adjustment",
    cameraPosition: [-0.8, 0.3, 3.1],
    cameraTarget: [-0.75, -0.25, 0.25],
  },
  {
    id: 9,
    title: "Heavy-Duty Shaft",
    shortLabel: "Heavy-Duty Shaft",
    description:
      "Oversized high-strength alloy/carbon steel shaft designed for tough services with high power transmission capacity and reduced impeller overhang.",
    advantage:
      "Minimizes shaft deflection at the seal face and maximizes bearing and packing life.",
    componentKey: "shaft",
    cameraPosition: [-1.4, 0.9, 3.2],
    cameraTarget: [-1.05, 0.15, 0],
  },
  {
    id: 10,
    title: "Double Sealing Arrangement",
    shortLabel: "Bearing Seals",
    description:
      "Double sealed with V-ring protected lip seals at both ends of the bearing cartridge to isolate bearings from slurry, dust, and moisture contamination.",
    advantage:
      "Ensures trouble-free continuous rotation in harsh wet and dusty plant environments.",
    componentKey: "lipSeal",
    cameraPosition: [-0.5, 0.7, 2.7],
    cameraTarget: [-0.45, 0.15, 0],
  },
  {
    id: 11,
    title: "Taper Roller Bearings",
    shortLabel: "Taper Roller Bearings",
    description:
      "Heavy-duty grease-lubricated taper roller bearings housed in a self-contained sealed cartridge engineered for high radial and axial thrust loads.",
    advantage:
      "Double bearing arrangements support heavy slurry duties with extended L10 bearing life.",
    componentKey: "bearings",
    cameraPosition: [-1.6, 0.8, 2.8],
    cameraTarget: [-1.2, 0.15, 0],
  },
  {
    id: 12,
    title: "Optional Bearing Arrangements",
    shortLabel: "Spherical / Cylindrical",
    description:
      "Optional spherical roller bearing and cylindrical roller bearing cartridge configurations are available for specialized high-load operating conditions.",
    advantage:
      "Customizable bearing kinematics matched to drive arrangement and axial load profiles.",
    componentKey: "optionalBearings",
    cameraPosition: [-1.3, 1.0, 2.9],
    cameraTarget: [-1.05, 0.15, 0],
  },
];

export interface MaterialConstructionRow {
  component: string;
  metalStandard: string;
  rubberStandard: string;
}

export const MATERIALS_OF_CONSTRUCTION: MaterialConstructionRow[] = [
  { component: "Casing / Case Liners", metalStandard: "High Chrome", rubberStandard: "Natural rubber" },
  { component: "Impeller", metalStandard: "High Chrome", rubberStandard: "Natural rubber" },
  { component: "Back Liner", metalStandard: "High Chrome", rubberStandard: "Natural rubber" },
  { component: "Expeller", metalStandard: "High Chrome", rubberStandard: "High Chrome" },
  { component: "Expeller Ring", metalStandard: "High Chrome", rubberStandard: "Natural rubber" },
  { component: "Shaft Sleeve", metalStandard: "High Chrome", rubberStandard: "High Chrome" },
  { component: "Shaft", metalStandard: "Carbon steel", rubberStandard: "Carbon steel" },
  { component: "Seals", metalStandard: "Nitrile", rubberStandard: "Nitrile" },
];

export interface SealingOption {
  id: "full-flow" | "low-flow" | "expeller" | "mechanical";
  name: string;
  tagline: string;
  principle: string;
  suitability: string;
  flushNote: string;
  keyParts: string[];
}

export const SEALING_OPTIONS: SealingOption[] = [
  {
    id: "full-flow",
    name: "Full Flow",
    tagline: "Maximum Packing Wear Life",
    principle:
      "The lantern ring is placed in the bottom of the stuffing box while the box is protected by a lip seal to prevent damage from temporary concentrate variations.",
    suitability:
      "Use for suction conditions not suitable for centrifugal sealing when product dilution is not important.",
    flushNote: "Full flush water flow maintains cool, clean packing faces.",
    keyParts: ["Lantern Ring at Stuffing Box Base", "Protective Lip Seal", "Multiple Packing Rings", "External Flush Supply"],
  },
  {
    id: "low-flow",
    name: "Low Flow",
    tagline: "Minimized Process Dilution",
    principle:
      "One ring of packing is positioned in front of the lantern ring to throttle flush water entry into the pump chamber. The expeller is not used on flushed seal assemblies.",
    suitability:
      "Use for suction conditions not suitable for centrifugal sealing when product dilution needs to be minimized.",
    flushNote: "Reduced flush water consumption with controlled gland lubrication.",
    keyParts: ["Front Throttling Packing Ring", "Positioned Lantern Ring", "Protective Lip Seal", "Low-Volume Flush Port"],
  },
  {
    id: "expeller",
    name: "Standard Expeller Shaft Seal",
    tagline: "Dry Dynamic Sealing, Zero Dilution",
    principle:
      "Primary high-performance hydrodynamic expeller dry seal creates counter-pressure to seal the shaft while running; a secondary packed gland seal stops leakage when stationary.",
    suitability:
      "Used for zero product dilution against positive suction head without gland leakage during operation.",
    flushNote: "Dry-running dynamic expeller + three rings of grease-lubricated stationary packing.",
    keyParts: ["Hydrodynamic Expeller", "Expeller Ring", "Back Impeller Vanes", "3-Ring Grease-Lubricated Packing"],
  },
  {
    id: "mechanical",
    name: "Orion Series Slurry Mechanical Seal",
    tagline: "Zero Leakage Engineered Cartridge",
    principle:
      "Available as a single slurry-type front-flush mechanical seal or a double mechanical seal requiring external barrier fluid, with dead-end flush possible on the double seal.",
    suitability:
      "Used when zero stuffing box leakage or zero product dilution is critical to plant safety and process control.",
    flushNote: "Supports single front-flush or pressurized double barrier-fluid cartridge configuration.",
    keyParts: ["Silicon Carbide / Hard Seal Faces", "Spring-Loaded Cartridge Sleeve", "Barrier Fluid / Flush Port", "Stationary Gland Plate"],
  },
];

export interface ImpellerConfig {
  id: "closed" | "vortex" | "recessed-vortex";
  name: string;
  subtitle: string;
  description: string;
  hydraulicBehavior: string;
  applicationFocus: string;
  flowCharacteristics: string[];
}

export const IMPELLER_CONFIGURATIONS: ImpellerConfig[] = [
  {
    id: "closed",
    name: "Standard Closed Impeller",
    subtitle: "High-Efficiency Radial & Mixed-Flow Vanes",
    description:
      "Radial or partial mixed-flow main vanes enclosed between front and back shrouds, reducing hydraulic shock losses at the suction eye while maintaining high head at slow speeds.",
    hydraulicBehavior:
      "Fluid enters the impeller eye axially and accelerates smoothly through enclosed vane passages into the volute with minimal recirculation.",
    applicationFocus:
      "Standard heavy-duty and mining-duty abrasive slurry transfer requiring high hydraulic efficiency and lowest power consumption.",
    flowCharacteristics: [
      "Enclosed front & back shroud guidance",
      "Front & back expelling vanes reduce recirculation",
      "Optimized for Best Efficiency Point (BEP) operation",
    ],
  },
  {
    id: "vortex",
    name: "Induced Flow (Vortex) Impeller",
    subtitle: "Semi-Recessed Large-Solids Passage",
    description:
      "Open-shroud vane profile partially recessed inside the casing back wall, inducing a controlled swirling vortex within the volute chamber.",
    hydraulicBehavior:
      "Rotating vanes induce an angular pressure vortex that carries entrained solids and air-laden slurries through the casing with lower direct vane impact.",
    applicationFocus:
      "Coarse solids, fibrous slurries, frothy pulps, and duties prone to air locking or large-particle abrasion.",
    flowCharacteristics: [
      "Wide unobstructed volute passage",
      "Reduced direct particle impingement on vanes",
      "Handles entrained air and large suspended solids",
    ],
  },
  {
    id: "recessed-vortex",
    name: "Fully Recessed Induced Flow (Vortex) Impeller",
    subtitle: "Maximum Free-Passage Geometry",
    description:
      "Impeller sits completely recessed behind the main casing flow path, leaving an unobstructed full-bore volute channel between suction and discharge.",
    hydraulicBehavior:
      "Energy transfers via a secondary induced vortex driven by the recessed impeller face, allowing oversized or fragile solids to pass without contacting the vanes.",
    applicationFocus:
      "Available on designated HM (HM50–HM150, HM250) and MM (MM100–MM200, MM300–MM350) models for extreme solids passage.",
    flowCharacteristics: [
      "Full unobstructed casing cross-section",
      "Minimal mechanical degradation of shear-sensitive solids",
      "Available on select HM and MM sizes per brochure",
    ],
  },
];

export interface PumpModelSpec {
  model: string;
  series: "HM" | "HR" | "MM" | "MR";
  duty: "Heavy Duty" | "Mining Duty";
  recessedVortexAvailable: boolean;
  inletMm: number;
  inletIn: number;
  outletMm: number;
  outletIn: number;
  heightMm: number;
  heightIn: number;
  lengthMm: number;
  lengthIn: number;
  widthMm: number;
  widthIn: number;
  doubleWeightKg: number | null;
  doubleWeightLbs: number | null;
  singleWeightKg: number;
  singleWeightLbs: number;
  weightNote?: string;
}

export const PUMP_SPECIFICATIONS: PumpModelSpec[] = [
  // HEAVY DUTY - HM SERIES (Brochure Page 10)
  { model: "HM50", series: "HM", duty: "Heavy Duty", recessedVortexAvailable: true, inletMm: 50, inletIn: 2, outletMm: 32, outletIn: 1.5, heightMm: 433, heightIn: 17, lengthMm: 713, lengthIn: 28, widthMm: 360, widthIn: 14, doubleWeightKg: 160, doubleWeightLbs: 353, singleWeightKg: 136, singleWeightLbs: 300 },
  { model: "HM75", series: "HM", duty: "Heavy Duty", recessedVortexAvailable: true, inletMm: 75, inletIn: 3, outletMm: 50, outletIn: 2, heightMm: 438, heightIn: 17, lengthMm: 734, lengthIn: 29, widthMm: 360, widthIn: 14, doubleWeightKg: 200, doubleWeightLbs: 441, singleWeightKg: 161, singleWeightLbs: 355 },
  { model: "HM100", series: "HM", duty: "Heavy Duty", recessedVortexAvailable: true, inletMm: 100, inletIn: 4, outletMm: 75, outletIn: 3, heightMm: 505, heightIn: 20, lengthMm: 880, lengthIn: 35, widthMm: 424, widthIn: 17, doubleWeightKg: 320, doubleWeightLbs: 705, singleWeightKg: 250, singleWeightLbs: 551 },
  { model: "HM150", series: "HM", duty: "Heavy Duty", recessedVortexAvailable: true, inletMm: 150, inletIn: 6, outletMm: 100, outletIn: 4, heightMm: 630, heightIn: 25, lengthMm: 1025, lengthIn: 40, widthMm: 545, widthIn: 21, doubleWeightKg: 550, doubleWeightLbs: 1213, singleWeightKg: 440, singleWeightLbs: 970 },
  { model: "HM200", series: "HM", duty: "Heavy Duty", recessedVortexAvailable: false, inletMm: 200, inletIn: 8, outletMm: 150, outletIn: 6, heightMm: 855, heightIn: 34, lengthMm: 1258, lengthIn: 50, widthMm: 686, widthIn: 27, doubleWeightKg: 1220, doubleWeightLbs: 2690, singleWeightKg: 1010, singleWeightLbs: 2227 },
  { model: "HM250", series: "HM", duty: "Heavy Duty", recessedVortexAvailable: true, inletMm: 250, inletIn: 10, outletMm: 200, outletIn: 8, heightMm: 1030, heightIn: 41, lengthMm: 1463, lengthIn: 58, widthMm: 830, widthIn: 33, doubleWeightKg: 2040, doubleWeightLbs: 4497, singleWeightKg: 1660, singleWeightLbs: 3660 },
  { model: "HM300", series: "HM", duty: "Heavy Duty", recessedVortexAvailable: false, inletMm: 300, inletIn: 12, outletMm: 250, outletIn: 10, heightMm: 1150, heightIn: 45, lengthMm: 1591, lengthIn: 63, widthMm: 1000, widthIn: 39, doubleWeightKg: 2850, doubleWeightLbs: 6283, singleWeightKg: 1900, singleWeightLbs: 4189 },

  // HEAVY DUTY - HR SERIES (Brochure Page 10)
  { model: "HR50", series: "HR", duty: "Heavy Duty", recessedVortexAvailable: false, inletMm: 50, inletIn: 2, outletMm: 32, outletIn: 1.5, heightMm: 428, heightIn: 17, lengthMm: 709, lengthIn: 28, widthMm: 360, widthIn: 14, doubleWeightKg: 180, doubleWeightLbs: 397, singleWeightKg: 126, singleWeightLbs: 278 },
  { model: "HR75", series: "HR", duty: "Heavy Duty", recessedVortexAvailable: false, inletMm: 75, inletIn: 3, outletMm: 50, outletIn: 2, heightMm: 463, heightIn: 18, lengthMm: 729, lengthIn: 29, widthMm: 360, widthIn: 14, doubleWeightKg: 220, doubleWeightLbs: 485, singleWeightKg: 145, singleWeightLbs: 320 },
  { model: "HR100", series: "HR", duty: "Heavy Duty", recessedVortexAvailable: false, inletMm: 100, inletIn: 4, outletMm: 75, outletIn: 3, heightMm: 555, heightIn: 22, lengthMm: 913, lengthIn: 36, widthMm: 424, widthIn: 17, doubleWeightKg: 330, doubleWeightLbs: 728, singleWeightKg: 270, singleWeightLbs: 595 },
  { model: "HR150", series: "HR", duty: "Heavy Duty", recessedVortexAvailable: false, inletMm: 150, inletIn: 6, outletMm: 100, outletIn: 4, heightMm: 713, heightIn: 28, lengthMm: 1097, lengthIn: 43, widthMm: 545, widthIn: 21, doubleWeightKg: 630, doubleWeightLbs: 1389, singleWeightKg: 510, singleWeightLbs: 1124 },
  { model: "HR200", series: "HR", duty: "Heavy Duty", recessedVortexAvailable: false, inletMm: 200, inletIn: 8, outletMm: 150, outletIn: 6, heightMm: 965, heightIn: 38, lengthMm: 1295, lengthIn: 51, widthMm: 686, widthIn: 27, doubleWeightKg: 1250, doubleWeightLbs: 2756, singleWeightKg: 1065, singleWeightLbs: 2348 },
  { model: "HR250", series: "HR", duty: "Heavy Duty", recessedVortexAvailable: false, inletMm: 250, inletIn: 10, outletMm: 200, outletIn: 8, heightMm: 1125, heightIn: 44, lengthMm: 1550, lengthIn: 61, widthMm: 830, widthIn: 33, doubleWeightKg: 2110, doubleWeightLbs: 4652, singleWeightKg: 1715, singleWeightLbs: 3781 },

  // MINING DUTY - MM SERIES (Brochure Page 11)
  { model: "MM100", series: "MM", duty: "Mining Duty", recessedVortexAvailable: true, inletMm: 100, inletIn: 4, outletMm: 75, outletIn: 3, heightMm: 454, heightIn: 18, lengthMm: 730, lengthIn: 29, widthMm: 360, widthIn: 14, doubleWeightKg: 230, doubleWeightLbs: 507, singleWeightKg: 170, singleWeightLbs: 375 },
  { model: "MM150", series: "MM", duty: "Mining Duty", recessedVortexAvailable: true, inletMm: 150, inletIn: 6, outletMm: 100, outletIn: 4, heightMm: 527, heightIn: 21, lengthMm: 889, lengthIn: 35, widthMm: 424, widthIn: 17, doubleWeightKg: 370, doubleWeightLbs: 816, singleWeightKg: 275, singleWeightLbs: 606 },
  { model: "MM200", series: "MM", duty: "Mining Duty", recessedVortexAvailable: true, inletMm: 200, inletIn: 8, outletMm: 150, outletIn: 6, heightMm: 710, heightIn: 28, lengthMm: 1073, lengthIn: 42, widthMm: 545, widthIn: 21, doubleWeightKg: 650, doubleWeightLbs: 1433, singleWeightKg: 525, singleWeightLbs: 1157 },
  { model: "MM250", series: "MM", duty: "Mining Duty", recessedVortexAvailable: false, inletMm: 250, inletIn: 10, outletMm: 200, outletIn: 8, heightMm: 885, heightIn: 35, lengthMm: 1245, lengthIn: 49, widthMm: 686, widthIn: 27, doubleWeightKg: 1350, doubleWeightLbs: 2976, singleWeightKg: 1095, singleWeightLbs: 2414 },
  { model: "MM300", series: "MM", duty: "Mining Duty", recessedVortexAvailable: true, inletMm: 300, inletIn: 12, outletMm: 250, outletIn: 10, heightMm: 1055, heightIn: 42, lengthMm: 1483, lengthIn: 58, widthMm: 830, widthIn: 33, doubleWeightKg: 2150, doubleWeightLbs: 4740, singleWeightKg: 1775, singleWeightLbs: 3913 },
  { model: "MM350", series: "MM", duty: "Mining Duty", recessedVortexAvailable: true, inletMm: 350, inletIn: 14, outletMm: 300, outletIn: 12, heightMm: 1080, heightIn: 43, lengthMm: 1527, lengthIn: 60, widthMm: 830, widthIn: 33, doubleWeightKg: 2300, doubleWeightLbs: 5071, singleWeightKg: 1960, singleWeightLbs: 4321 },
  { model: "MM400", series: "MM", duty: "Mining Duty", recessedVortexAvailable: false, inletMm: 400, inletIn: 16, outletMm: 350, outletIn: 14, heightMm: 1250, heightIn: 49, lengthMm: 1620, lengthIn: 64, widthMm: 1000, widthIn: 39, doubleWeightKg: 3000, doubleWeightLbs: 6614, singleWeightKg: 2105, singleWeightLbs: 4641 },
  { model: "MM500", series: "MM", duty: "Mining Duty", recessedVortexAvailable: false, inletMm: 500, inletIn: 20, outletMm: 450, outletIn: 18, heightMm: 1726, heightIn: 68, lengthMm: 2180, lengthIn: 86, widthMm: 1110, widthIn: 44, doubleWeightKg: null, doubleWeightLbs: null, singleWeightKg: 5980, singleWeightLbs: 13184 },

  // MINING DUTY - MR SERIES (Brochure Page 11)
  { model: "MR300", series: "MR", duty: "Mining Duty", recessedVortexAvailable: false, inletMm: 300, inletIn: 12, outletMm: 250, outletIn: 10, heightMm: 1035, heightIn: 41, lengthMm: 1506, lengthIn: 59, widthMm: 830, widthIn: 33, doubleWeightKg: 2450, doubleWeightLbs: 5401, singleWeightKg: 1520, singleWeightLbs: 3351 },
  { model: "MR350", series: "MR", duty: "Mining Duty", recessedVortexAvailable: false, inletMm: 350, inletIn: 14, outletMm: 300, outletIn: 12, heightMm: 1257, heightIn: 49, lengthMm: 1665, lengthIn: 66, widthMm: 1000, widthIn: 39, doubleWeightKg: null, doubleWeightLbs: null, singleWeightKg: 1600, singleWeightLbs: 5732, weightNote: "Brochure prints 1,600 kg / 5,732 lbs for MR350 Single Adjustment bare shaft pump weight (verify for quotation)." },
  { model: "MR500", series: "MR", duty: "Mining Duty", recessedVortexAvailable: false, inletMm: 489, inletIn: 20, outletMm: 438, outletIn: 18, heightMm: 2064, heightIn: 81, lengthMm: 2689, lengthIn: 106, widthMm: 1204, widthIn: 47, doubleWeightKg: null, doubleWeightLbs: null, singleWeightKg: 8030, singleWeightLbs: 17703 },
];

export interface ProductFamilyGroup {
  id: "heavy-duty" | "mining-duty" | "specialty";
  category: string;
  headline: string;
  description: string;
  families: {
    code: string;
    name: string;
    lining: string;
    sizeRange: string;
    summary: string;
    highlights: string[];
  }[];
}

export const PRODUCT_FAMILIES: ProductFamilyGroup[] = [
  {
    id: "heavy-duty",
    category: "Heavy Duty Series",
    headline: "HM Hard-Metal & HR Rubber-Lined",
    description:
      "Versatile heavy-duty horizontal slurry pumps engineered for continuous abrasive pumping across industrial processing, hydrocyclone feed, and plant slurry transfer.",
    families: [
      {
        code: "HM Series",
        name: "HM — Heavy Duty Hard Metal",
        lining: "High Chrome Alloy Wet End",
        sizeRange: "HM50 to HM300 (50 mm – 300 mm inlet)",
        summary:
          "Split suction and discharge flanges with High Chrome casing, impeller, and back liner for coarse or sharp abrasive particles.",
        highlights: [
          "Split flanges on all HM models for metric/ANSI alignment",
          "Optional fully recessed induced vortex impeller (HM50–HM150, HM250)",
          "Single or optional double adjustment bearing frame",
        ],
      },
      {
        code: "HR Series",
        name: "HR — Heavy Duty Rubber Lined",
        lining: "Natural Rubber Wet-End Liners",
        sizeRange: "HR50 to HR250 (50 mm – 250 mm inlet)",
        summary:
          "Replaceable natural rubber case liners, impeller, and backliner paired with slotted flanges for fine abrasive and corrosive slurries.",
        highlights: [
          "Slotted flanges accommodate most metric or ANSI standards",
          "Interchangeable with hard-metal platform components",
          "Extra-thick elastomer sections at high-wear zones",
        ],
      },
    ],
  },
  {
    id: "mining-duty",
    category: "Mining Duty Series",
    headline: "MM Hard-Metal & MR Rubber-Lined",
    description:
      "High-capacity mining-duty horizontal slurry pumps engineered for severe abrasive tailings, mineral concentrators, and high-tonnage hydrocyclone feed.",
    families: [
      {
        code: "MM Series",
        name: "MM — Mining Duty Hard Metal",
        lining: "High Chrome Alloy Wet End",
        sizeRange: "MM100 to MM500 (100 mm – 500 mm inlet)",
        summary:
          "Heavy-wall High Chrome castings built for extreme continuous mining slurry duties up to 500 mm suction connections.",
        highlights: [
          "Split suction & discharge flanges across all MM sizes",
          "Available with fully recessed vortex impeller on MM100–MM200, MM300–MM350",
          "High-strength carbon steel shaft in sealed taper-roller cartridge",
        ],
      },
      {
        code: "MR Series",
        name: "MR — Mining Duty Rubber Lined",
        lining: "Natural Rubber Wet-End Liners",
        sizeRange: "MR300 to MR500 (300 mm – 489 mm inlet)",
        summary:
          "Large-frame rubber-lined mining slurry pumps combining corrosion-resistant elastomer wear life with heavy-duty bearing assemblies.",
        highlights: [
          "Heavy-tonnage flow capability up to MR500 (8,030 kg bare shaft)",
          "Replaceable molded natural rubber liners & impeller",
          "Back pull-out and front pull-out maintenance capability",
        ],
      },
    ],
  },
  {
    id: "specialty",
    category: "Specialty Configurations",
    headline: "HP, HG, HT & HH Application Builds",
    description:
      "Application-engineered Orion Series variants adapted for elevated discharge pressures, oversized gravel passage, tunneling elbows, and high-head duties.",
    families: [
      {
        code: "HP",
        name: "HP — High Pressure",
        lining: "Heavy-Duty Reinforced Casing",
        sizeRange: "Configured per duty requirement",
        summary: "Same hydraulic platform as HM with a heavier-duty casing engineered for higher operating pressures.",
        highlights: ["Multi-stage series pumping capability", "Reinforced casing bolting & wall thickness"],
      },
      {
        code: "HG",
        name: "HG — Heavy-Duty Gravel",
        lining: "Wide-Passage Dredge & Gravel Wet End",
        sizeRange: "Equal suction & discharge flange sizing",
        summary: "Suction and discharge flanges share the same diameter with fewer impeller vanes to pass larger material sizes.",
        highlights: ["Large spherical solid passage", "Optimized for sand, gravel & aggregate extraction"],
      },
      {
        code: "HT",
        name: "HT — Heavy-Duty Tunneling",
        lining: "Cast 90° Elbow Integration",
        sizeRange: "Configured per tunneling requirement",
        summary: "Based on the HM platform with a special 90° elbow cast directly into the casing for compact tunneling installation.",
        highlights: ["Integrated cast 90° elbow geometry", "Compact footprint for tunnel boring slurry circuits"],
      },
      {
        code: "HH",
        name: "HH — High Head",
        lining: "Oversized Impeller Geometry",
        sizeRange: "Larger impeller for given flange size",
        summary: "Incorporates a larger-diameter impeller for a given flange size to generate elevated total dynamic head.",
        highlights: ["High head per stage at controlled tip speed", "High hydraulic efficiency near BEP"],
      },
    ],
  },
];

export const MOTOR_ARRANGEMENTS = [
  { name: "Overhead Mounted", note: "Belt-driven motor elevated above bearing frame for compact floor footprint." },
  { name: "Reverse Overhead Mounted", note: "Motor cantilevered toward the wet end for tight rear-clearance pump rooms." },
  { name: "Direct Coupled", note: "In-line motor coupling on heavy baseplate for high-power mining drives." },
  { name: "Side Mounted", note: "Parallel side-by-side belt drive for low overhead clearance pump bays." },
];

export const SUCTION_PIPING_COMPONENTS = [
  { step: 1, name: "Flange Adapter", detail: "Adapts pump flange drilling patterns to slurry hose system components." },
  { step: 2, name: "Rubber-Lined Steel Reducer", detail: "Smoothly steps down suction pipe diameter entering the pump inlet." },
  { step: 3, name: "Rubber Compensator", detail: "Provides axial flexibility on the suction side for easier disassembly and maintenance." },
  { step: 4, name: "Branch Pipe T90 (Inlet Water)", detail: "Dedicated 90° branch port for dilution or priming water entry." },
  { step: 5, name: "Branch Pipe T90 (Drainage)", detail: "Dedicated 90° branch port for safe line drainage prior to servicing." },
  { step: 6, name: "Knife Gate Valve", detail: "Positive shut-off isolation between sump and pump suction." },
];
