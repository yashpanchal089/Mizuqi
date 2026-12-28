export interface TreatmentStage {
  id: string;
  stepNumber: number;
  name: string;
  category: 'Purification' | 'Ionization';
  shortDesc: string;
  scientificMechanism: string;
  whatItRemoves: string[];
  keyComponents: string[];
  porosityOrRating: string;
  maintenanceNote: string;
}

export interface ExplodedComponentHotspot {
  id: string;
  name: string;
  xPercent: number; // For interactive overlay
  yPercent: number;
  category: string;
  material: string;
  function: string;
  engineeringSpec: string;
}

export interface PhLevelInfo {
  ph: number;
  label: string;
  category: 'Acidic' | 'Neutral' | 'Mild Alkaline' | 'High Alkaline';
  color: string;
  description: string;
  recommendedUse: string;
  scientificFact: string;
}

export const TREATMENT_STAGES: TreatmentStage[] = [
  {
    id: 'stage-1-sediment',
    stepNumber: 1,
    name: 'Spun Polypropylene Sediment Filtration',
    category: 'Purification',
    shortDesc: 'Physical barrier filtration trapping particulate matter, rust, and silt.',
    scientificMechanism: 'Multi-density graduated depth filtration where fibers are tightly packed toward the core to capture progressively smaller microscopic particles without clogging surface flow.',
    whatItRemoves: ['Suspended silt & sand', 'Rust flakes from pipe decay', 'Visible turbidity', 'Colloidal sediment'],
    keyComponents: ['Spun 100% Virgin Polypropylene', 'Reinforced Pressure Housing', 'NBR O-Ring Seal'],
    porosityOrRating: '5.0 to 1.0 Micron Depth Gradient',
    maintenanceNote: 'Inspect and replace every 3 to 6 months depending on local municipal pipeline silt levels.'
  },
  {
    id: 'stage-2-carbon',
    stepNumber: 2,
    name: 'High-Iodine Activated Carbon Block',
    category: 'Purification',
    shortDesc: 'Adsorption filtration eliminating chlorine, disinfectants, and organic taste compounds.',
    scientificMechanism: 'Micro-porous carbon matrix offering massive internal surface area (>1,100 m²/g) that chemically bonds and adsorbs free chlorine, trihalomethanes (THMs), and volatile organic compounds.',
    whatItRemoves: ['Free chlorine & chloramines', 'Volatile organic compounds (VOCs)', 'Unpleasant chemical odors', 'Pesticide traces'],
    keyComponents: ['Acid-washed Coconut Shell Carbon Block', 'End-cap Polyethylene Binders', 'Protective Outer Non-Woven Wrap'],
    porosityOrRating: '0.5 to 5.0 Micron Carbon Matrix (Iodine No. 1100+)',
    maintenanceNote: 'Critical for protecting the subsequent thin-film RO membrane from chlorine oxidation.'
  },
  {
    id: 'stage-3-ro',
    stepNumber: 3,
    name: 'Thin-Film Composite (TFC) Reverse Osmosis',
    category: 'Purification',
    shortDesc: 'Semi-permeable molecular separation reducing dissolved heavy metals and high TDS.',
    scientificMechanism: 'Water is driven under pressure (60-80 PSI) across a semi-permeable polyamide membrane. Water molecules pass through pores while larger dissolved mineral ions and heavy metals are channeled to the drain.',
    whatItRemoves: ['Dissolved heavy metals (Lead, Arsenic, Cadmium)', 'Excess fluorides & nitrates', 'High Total Dissolved Solids (TDS)', 'Micro-plastics & bacteria'],
    keyComponents: ['Cross-linked Aromatic Polyamide Membrane', 'High-Pressure Booster Pump (24-36V DC)', 'Auto-Flush Solenoid Valve'],
    porosityOrRating: '0.0001 Micron (0.1 Nanometre)',
    maintenanceNote: 'Requires periodic auto-flushing to prevent mineral scaling. Membrane typically replaced every 18 to 24 months.'
  },
  {
    id: 'stage-4-mineral',
    stepNumber: 4,
    name: 'Post-Carbon & Mineral Balancing Matrix',
    category: 'Purification',
    shortDesc: 'Restoring essential trace minerals and stabilizing water pH naturally after RO separation.',
    scientificMechanism: 'Demineralized pure RO water passes through culinary-grade natural bioceramic mineral beads containing calibrated amounts of calcium, magnesium, and potassium ions to balance taste and palatability.',
    whatItRemoves: ['Stagnant taste', 'Acidity resulting from complete mineral stripping'],
    keyComponents: ['Calcite / Maifan Ceramic Granules', 'Secondary Acid-Washed Carbon Polisher', 'Anti-Microbial Silver Impregnation [Optional]'],
    porosityOrRating: 'Granular flow matrix with mineral release',
    maintenanceNote: 'Replace cartridge every 12 months to maintain balanced mineral release.'
  },
  {
    id: 'stage-5-uv',
    stepNumber: 5,
    name: 'UV-C Disinfection Chamber (Germicidal)',
    category: 'Purification',
    shortDesc: 'High-intensity 254nm ultraviolet irradiation neutralizing microbial DNA.',
    scientificMechanism: 'Micro-organisms exposed to 254nm shortwave UV light absorb photonic energy that ruptures their DNA/RNA thymine dimers, permanently inactivating replication capability without chemical additives.',
    whatItRemoves: ['Pathogenic bacteria (E. coli, Salmonella)', 'Waterborne viruses', 'Cysts and microbial pathogens'],
    keyComponents: ['Quartz Glass Sleeve (High UV Transmittance)', 'Philips/Osram Germicidal Cold-Cathode UV Tube', 'Stainless Steel 316L Reflective Reaction Chamber'],
    porosityOrRating: '253.7 nm UV-C Wavelength (>30 mJ/cm² dosage)',
    maintenanceNote: 'UV lamp should be replaced annually; quartz sleeve cleaned during periodic service.'
  },
  {
    id: 'stage-6-ionization',
    stepNumber: 6,
    name: 'Electrolytic Ionization & Hydrogen Enrichment',
    category: 'Ionization',
    shortDesc: 'Controlled electrical electrolysis separating water into alkaline and acidic streams.',
    scientificMechanism: 'Direct current (DC) passes between medical-grade platinum-coated titanium electrode plates separated by a cation/anion exchange diaphragm. Water molecules dissociate into H+ and OH- ions, generating ionized alkaline water enriched with dissolved molecular hydrogen (H2) at the cathode.',
    whatItRemoves: ['Separates positive mineral ions (Ca2+, Mg2+) from negative ions (Cl-, SO4 2-)'],
    keyComponents: ['Solid/Mesh Titanium Plates with Platinum Cladding', 'Ion-Selective Semi-Permeable Membrane Diaphragm', 'Microprocessor Controlled SMPS Power Modulation'],
    porosityOrRating: 'Continuous dynamic electrolysis (up to 250W SMPS)',
    maintenanceNote: 'Automated DARC reverse polarity cleaning cycle cleans scale buildup from titanium plates after each dispensing.'
  }
];

export const EXPLODED_HOTSPOTS: ExplodedComponentHotspot[] = [
  {
    id: 'hotspot-electrolysis',
    name: 'Electrolytic Ionization Chamber',
    xPercent: 48,
    yPercent: 38,
    category: 'Electrolysis Core',
    material: 'Grade-1 Titanium dipped in 99.99% Pure Platinum',
    function: 'Facilitates electrical current transfer through water to initiate electrochemical dissociation of water into dissolved H2 and OH- ions.',
    engineeringSpec: '7 to 9 Plates; Slotted/Mesh geometry for maximum contact surface area.'
  },
  {
    id: 'hotspot-smps',
    name: 'SMPS Power Modulation Board',
    xPercent: 24,
    yPercent: 62,
    category: 'Power Electronics',
    material: 'Industrial PCB with dual heatsinks & surge suppressors',
    function: 'Regulates exact direct current (DC) voltage and amperage to the electrolysis plates based on incoming water flow rate and TDS.',
    engineeringSpec: 'High-efficiency switching supply (85-264V AC input, dynamic DC output).'
  },
  {
    id: 'hotspot-sensor',
    name: 'Dual In-line TDS & Flow Sensor',
    xPercent: 78,
    yPercent: 72,
    category: 'Sensors & Telemetry',
    material: 'Titanium conductivity pins + Hall-effect turbine rotor',
    function: 'Continuously measures conductivity (TDS) and volumetric flow rate in real time, alerting the CPU if flow drops or water purity deviates.',
    engineeringSpec: 'Accuracy +/- 2% F.S.; 0 - 2,000 ppm reading capacity.'
  },
  {
    id: 'hotspot-valve',
    name: 'High-Cycle Solenoid Flush Valve',
    xPercent: 72,
    yPercent: 28,
    category: 'Fluid Mechanics',
    material: 'Food-grade POM body with stainless steel spring & EPDM seal',
    function: 'Automates regular high-velocity rinsing of membrane housings and discharge paths to flush away stagnant sediment and scale.',
    engineeringSpec: 'Rated for >100,000 operational duty cycles at up to 100 PSI.'
  },
  {
    id: 'hotspot-faucet',
    name: 'Dual-Dispense Dedicated Gooseneck Faucet',
    xPercent: 54,
    yPercent: 14,
    category: 'Dispensing Hardware',
    material: 'SUS304 Lead-Free Brushed Stainless Steel',
    function: 'Delivers purified or ionized drinking water through an isolated food-grade channel, avoiding cross-contamination with municipal tap water.',
    engineeringSpec: 'Ceramic disc valve core; 360-degree swivel spout.'
  }
];

export const PH_SCALE_DATA: PhLevelInfo[] = [
  {
    ph: 4.5,
    label: 'Mild Acidic Water',
    category: 'Acidic',
    color: '#F87171',
    description: 'Matches the natural acidity of human skin mantle (pH 4.5-5.5).',
    recommendedUse: 'Facial toning, gentle external skin rinsing, plant watering for acid-loving flora.',
    scientificFact: 'Not for drinking. Contains higher concentration of hydronium (H3O+) ions.'
  },
  {
    ph: 7.0,
    label: 'Purified Neutral Water',
    category: 'Neutral',
    color: '#34D399',
    description: 'Clean, multi-stage filtered water with balanced neutral mineral profile.',
    recommendedUse: 'Taking medications, preparing infant formula, and everyday clean hydration.',
    scientificFact: 'Equal concentration of H+ and OH- ions. Essential benchmark for safe pharmaceutical consumption.'
  },
  {
    ph: 8.5,
    label: 'Mild Alkaline Drinking Water',
    category: 'Mild Alkaline',
    color: '#38BDF8',
    description: 'Crisp, smooth water with modest alkalinity and dissolved hydrogen.',
    recommendedUse: 'Ideal for initial adaptation to alkaline water and everyday hydration.',
    scientificFact: 'Contains dissolved calcium and magnesium bicarbonate ions.'
  },
  {
    ph: 9.5,
    label: 'Optimal Ionized Alkaline Water',
    category: 'High Alkaline',
    color: '#0284C7',
    description: 'Pleasantly smooth mouthfeel preferred by culinary enthusiasts and active individuals.',
    recommendedUse: 'Brewing green tea, cooking rice, infusing coffee beans, active lifestyle hydration.',
    scientificFact: 'Higher pH accelerates extraction of polyphenols and tea aromatics due to micro-clustering surface tension.'
  },
  {
    ph: 10.5,
    label: 'Strong Alkaline Water',
    category: 'High Alkaline',
    color: '#6366F1',
    description: 'High hydroxyl concentration with mild saponification properties.',
    recommendedUse: 'Washing oil-based pesticide residues from vegetable peels and fresh produce.',
    scientificFact: 'Not intended for direct daily drinking due to high alkalinity.'
  }
];
