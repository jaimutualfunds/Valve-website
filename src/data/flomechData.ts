export const FLOMECH_COMPANY = {
  name: "FLOMECH",
  fullName: "Flomech Engineered Solutions",
  tagline: "ENGINEERED SOLUTIONS.",
  established: 2022,
  heroPositioning: "Engineering Precision. Industrial Performance.",
  supportingStatement:
    "Delivering engineered solutions across pumps, control valves, instrumentation, and industrial services.",
  mission:
    "To provide innovative, high-quality engineered solutions tailored to process industries, delivering value through technical expertise, customer service, and operational excellence.",
  vision:
    "To become a trusted global leader in engineered solutions, recognized for reliability, technical expertise, efficiency, and innovation.",
  aboutParagraphs: [
    "Established in 2022 and headquartered in Coimbatore, India, Flomech Engineered Solutions specializes in delivering engineered solutions spanning control valves, industrial pumps, instrumentation, and spare parts for critical process industries.",
    "Backed by a dedicated team of experienced application engineers and strategic alliances across the USA, Middle East (UAE, Oman, Bahrain & Kuwait), Europe, and Asia, Flomech partners with valve makers, skid manufacturers, and industrial operators to optimize plant performance.",
  ],
  pillars: [
    {
      title: "Customer Relation Management",
      description: "Building lasting industrial partnerships through responsive, personalized, and technically reliable solutions.",
    },
    {
      title: "Inside Sales Support",
      description: "Prompt technical documentation, sizing coordination, and seamless commercial response.",
    },
    {
      title: "Outside Sales Engineering",
      description: "On-site application assessment and tailored engineering recommendations matched to plant operating conditions.",
    },
    {
      title: "Strategic Global Network",
      description: "Active market expansion and technical alliances across India, Middle East, Europe, Asia, and the USA.",
    },
  ],
  contact: {
    email: "inquiry@flomech.net",
    phone: "+91 98422 55351",
    hours: "Monday – Friday, 9:00 AM – 5:00 PM IST",
    warehouse: {
      label: "Warehouse & Operations",
      addressLines: ["#15, 4th Street, 1st Cross,", "Ganapathypudur,", "Coimbatore – 641006, Tamil Nadu, India"],
    },
    corporateOffice: {
      label: "Corporate Office",
      addressLines: ["7B, 365/12, Mayflower Signature,", "Avinashi Road, Peelamedu,", "Coimbatore – 641004, Tamil Nadu, India"],
    },
  },
};

export interface FlomechService {
  id: string;
  code: string;
  title: string;
  summary: string;
  highlights: string[];
  featuredProduct?: boolean;
}

export const FLOMECH_SERVICES: FlomechService[] = [
  {
    id: "control-solutions",
    code: "01",
    title: "Comprehensive Control Solutions",
    summary:
      "Delivering high-performance control valves and integrated flow control assemblies to ensure accuracy and dependability in critical process loops.",
    highlights: [
      "Control valves engineered for critical service",
      "Precision process control across complex loops",
      "Reliable operation under demanding pressure & temperature",
      "Custom solutions tailored to plant specifications",
    ],
  },
  {
    id: "pumping-systems",
    code: "02",
    title: "Pumping Systems",
    summary:
      "Application-oriented industrial pumping solutions including the flagship Orion Series Horizontal Slurry Pump for abrasive, heavy-duty fluid handling.",
    highlights: [
      "Industrial pumping solutions across process sectors",
      "Abrasive slurry & heavy fluid handling",
      "Pumping system efficiency optimization",
      "Application-oriented pump selection & sizing",
    ],
    featuredProduct: true,
  },
  {
    id: "instrumentation",
    code: "03",
    title: "Instrumentation Expertise",
    summary:
      "Providing state-of-the-art industrial measurement and process monitoring instrumentation for operational accuracy and plant automation.",
    highlights: [
      "Continuous process monitoring",
      "Accurate measurement solutions",
      "Industrial instrumentation integration",
      "Operational precision and loop reliability",
    ],
  },
  {
    id: "spare-parts",
    code: "04",
    title: "Spare Parts & Maintenance",
    summary:
      "Supplying precision spare parts paired with preventive and corrective maintenance support to extend equipment life and minimize unplanned downtime.",
    highlights: [
      "Quality-verified wear & valve spare parts",
      "Preventive maintenance programs",
      "Corrective field maintenance",
      "Technical support & downtime reduction",
    ],
  },
  {
    id: "industry-expertise",
    code: "05",
    title: "Industry-Specific Expertise",
    summary:
      "Deep domain engineering experience across core process sectors, matching metallurgy, elastomers, and control hardware to process media.",
    highlights: ["Oil & Gas", "Chemical & Petrochemical", "Metal Processing", "Pulp & Paper"],
  },
  {
    id: "b2b-solutions",
    code: "06",
    title: "Strategic B2B Solutions",
    summary:
      "Strategic commercial partnership supporting engineering manufacturers with market development, product launches, and long-term industrial relationships.",
    highlights: [
      "Technical business development",
      "Industrial B2B marketing",
      "New product launch execution",
      "Strategic long-term customer relationships",
    ],
  },
];

export interface IndustryItem {
  name: string;
  scope: "Flomech Core Sector" | "Orion Series Application";
  description: string;
  image: string;
}

export const INDUSTRIES_GALLERY: IndustryItem[] = [
  {
    name: "Oil & Gas",
    scope: "Flomech Core Sector",
    description: "Control valves, process instrumentation, and engineered fluid handling for upstream, midstream, and refining facilities.",
    image: "/images/industry-oil-gas.webp",
  },
  {
    name: "Chemical & Petrochemical",
    scope: "Flomech Core Sector",
    description: "Precision flow control, corrosion-resistant pumping assemblies, and reliable instrumentation for continuous chemical processing.",
    image: "/images/industry-oil-gas.webp",
  },
  {
    name: "Metal Processing",
    scope: "Flomech Core Sector",
    description: "Heavy-duty fluid handling, scale-pit slurry transfer, cooling circuits, and spare-part lifecycle support for steel and metal plants.",
    image: "/images/industry-metals.webp",
  },
  {
    name: "Pulp & Paper",
    scope: "Flomech Core Sector",
    description: "Stock preparation pumping, lime slurry handling, and precision valve control across pulping and paper mill lines.",
    image: "/images/industry-metals.webp",
  },
];

export const ENQUIRY_CATEGORIES = [
  "Orion Series Slurry Pumps",
  "Other Pumping Systems",
  "Control Valves",
  "Instrumentation",
  "Spare Parts",
  "Maintenance",
  "Other Engineering Requirements",
];

export const FLOMECH_FAQS = [
  {
    q: "What does Flomech specialize in?",
    a: "Flomech specializes in engineered industrial solutions including control valves, pumping systems (including the Orion Series Horizontal Slurry Pump), instrumentation, and related spare parts for process industries.",
  },
  {
    q: "Which industries does Flomech serve?",
    a: "Flomech's core process sectors include Oil & Gas, Chemical & Petrochemical, Metal Processing, and Pulp & Paper, alongside mining, mineral processing, alumina, power plant ash, fertilizer, sand & gravel, and industrial slurry applications.",
  },
  {
    q: "How can I select the right Orion Series pump size or wet-end material?",
    a: "Hard-metal (High Chrome) and natural rubber-lined wet ends are interchangeable across corresponding frames, and selection depends on your specific pumping application, particle size, and chemical environment. Submit your duty parameters via our enquiry form for application engineering support.",
  },
];
