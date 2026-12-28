export interface ManufacturingStep {
  step: number;
  title: string;
  summary: string;
  details: string[];
}

export interface CompanyPillar {
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export const ABOUT_DATA = {
  vision: "To engineer water purification and ionization appliances that marry scientific rigor with elegant design—delivering tailored, transparent water solutions for homes and modern workplaces across India.",
  mission: "Empowering consumers with verifiable water quality, truthful education, precision Japanese-inspired electrolysis engineering, and uncompromising after-sales support.",
  philosophy: "We view water treatment not as a mystical cure, but as precision fluid engineering. Pure water requires disciplined mechanical filtration to remove hazardous contaminants; ionized water requires stable, medical-grade electrolysis to adjust pH and mineral conductivity. We never confuse the two.",
  
  pillars: [
    {
      title: "Scientific Transparency",
      subtitle: "Verified Metrics Over Hype",
      description: "We provide honest, testable specifications. We never claim alkaline water cures or prevents diseases, and we never rely on pseudoscience.",
      iconName: "ShieldCheck"
    },
    {
      title: "Precision Engineering",
      subtitle: "Industrial Tolerance & Materials",
      description: "From titanium-platinum electrode plates to NSF-compliant food grade polymers and lead-free SUS304 steel components.",
      iconName: "Cpu"
    },
    {
      title: "Engineered for Indian Waters",
      subtitle: "Borewell & Municipal Versatility",
      description: "Indian water supplies present fluctuating hardness, high TDS, and pipe sediment. Our multi-barrier approach handles real-world fluctuations.",
      iconName: "Activity"
    },
    {
      title: "Lifecycle Support",
      subtitle: "Prompt Service & Genuine Spares",
      description: "Direct technician support, scheduled preventive maintenance reminders, and guaranteed availability of authentic replacement cartridges.",
      iconName: "Clock"
    }
  ],

  manufacturingProcess: [
    {
      step: 1,
      title: "Component Sourcing & Incoming QC",
      summary: "Rigorous inspection of incoming raw materials and electronic modules.",
      details: [
        "Spectroscopic verification of titanium-platinum electrode plating thickness",
        "Hydrostatic pressure testing of filter housings to withstand up to 300 PSI burst limits",
        "Electronic continuity and surge testing of SMPS power modulation boards"
      ]
    },
    {
      step: 2,
      title: "Cleanroom Sub-Assembly",
      summary: "Precision assembly in controlled cleanroom environment.",
      details: [
        "Dust-free assembly of electrolytic cell stacks with food-grade silicone gaskets",
        "Ultrasonic welding and torque-controlled tightening of fluid connection manifolds",
        "Integration of micro-switches, solenoid valves, and Hall-effect flow meters"
      ]
    },
    {
      step: 3,
      title: "Multi-Point Functional & Wet Testing",
      summary: "Every machine undergoes active water flow testing before packaging.",
      details: [
        "Simulated 48-hour continuous cycle test for voltage stability and pH repeatability",
        "Dry-run protection sensor trigger verification",
        "Zero-leakage helium/hydraulic pressure test on all high-pressure RO fittings"
      ]
    },
    {
      step: 4,
      title: "Sanitization & Protective Packaging",
      summary: "Thorough drying, anti-microbial sealing, and shock-proof packaging.",
      details: [
        "Warm filtered air drying to eliminate internal residual moisture",
        "Cartridge inlet and outlet port anti-dust cap sealing",
        "Heavy-duty multi-layer custom foam padding designed for safe transit across India"
      ]
    },
    {
      step: 5,
      title: "Professional Installation & Water Baseline Test",
      summary: "Certified technicians install, measure baseline water, and instruct users.",
      details: [
        "Pre-installation raw water TDS, hardness, and pressure baseline recording",
        "Optimal plumbing hookup with pressure-reducing valves where necessary",
        "Hands-on customer demonstration of filter maintenance and self-cleaning cycles"
      ]
    },
    {
      step: 6,
      title: "Dedicated After-Sales & Spare Availability",
      summary: "Rapid response service network directly from our Mumbai headquarters.",
      details: [
        "Direct WhatsApp and phone assistance with product specialists",
        "Timely replacement filter dispatch with step-by-step guidance",
        "Comprehensive annual maintenance coverage options"
      ]
    }
  ],

  facilities: {
    mumbaiHQ: {
      city: "Mumbai, Maharashtra",
      role: "Corporate Headquarters, Executive Demo Lounge & Regional Technical Center",
      location: "Raheja Tipco Plaza, Shah Arcade 2, Unit 2/B, Rani Sati Marg, Malad East, Mumbai 400097",
      status: "Active & Open for Appointments"
    },
    puneFacility: {
      city: "Pune, Maharashtra",
      role: "Assembly & Precision Calibration Operations [Client Confirmation Pending]",
      note: "Operations in Pune have been indicated in preliminary project briefs. Full address and operational facility specifics will be confirmed prior to public distribution.",
      status: "Operational Briefed"
    },
    suratFacility: {
      city: "Surat, Gujarat",
      role: "Component Warehousing & Regional Distribution [Client Confirmation Pending]",
      note: "Surat operations are under project planning and coordination. Final facility certifications and exact dispatch metrics will be published upon commercial audit.",
      status: "Operational Briefed"
    }
  },

  galleryPhotos: [
    {
      title: "Precision Assembly & Spectrometry Lab",
      image: "/images/lab-testing.jpg",
      caption: "Engineers inspecting fluid manifold conductivity and calibrated flow rates."
    },
    {
      title: "Electrolytic Cell Core Calibration",
      image: "/images/ionization-cell.jpg",
      caption: "Micro-mesh titanium and platinum electrode chamber under testing."
    },
    {
      title: "Final Product Inspection Station",
      image: "/images/ro-purifier.jpg",
      caption: "Pre-dispatch zero-leakage hydraulic pressure checks."
    },
    {
      title: "Executive Product Experience Lounge",
      image: "/images/hero-purifier.jpg",
      caption: "Interactive touch display and real-time pH testing station."
    }
  ]
};
