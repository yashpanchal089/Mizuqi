export type ProductCategory = 'uv' | 'ro' | 'ionizer';
export type IntendedUse = 'countertop' | 'under-sink' | 'residential' | 'commercial';

export interface ProductSpecification {
  label: string;
  value: string;
  isPlaceholder?: boolean;
}

export interface ProductItem {
  id: string;
  category: ProductCategory;
  intendedUse: IntendedUse[];
  name: string;
  modelCode: string;
  isPlaceholder: boolean;
  subtitle: string;
  description: string;
  badge?: string;
  image: string;
  galleryImages: string[];
  keyFeatures: string[];
  specifications: ProductSpecification[];
  maintenanceInfo: string;
  warranty: string;
  filterLife: string;
  dimensions: string;
  flowRate: string;
  powerRating: string;
}

export const PRODUCT_CATEGORIES: {
  id: ProductCategory;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  {
    id: 'uv',
    label: 'UV Water Purifiers',
    shortLabel: 'UV Purifiers',
    description: '4 chemical-free UV-C disinfection models for municipal & low-TDS water',
  },
  {
    id: 'ro',
    label: 'RO Water Purifiers',
    shortLabel: 'RO Systems',
    description: '3 multi-stage Reverse Osmosis systems for borewell & high-TDS water',
  },
  {
    id: 'ionizer',
    label: 'Alkaline Water Ionizers',
    shortLabel: 'Alkaline Ionizers',
    description: '2 precision Japanese-inspired titanium-platinum electrolysis models',
  },
];

export const PRODUCTS_DATA: ProductItem[] = [
  // ===========================================================================
  // UV CATEGORY — 4 PRODUCTS
  // ===========================================================================
  {
    id: 'mizuqi-uv-pure-compact',
    category: 'uv',
    intendedUse: ['countertop', 'residential'],
    name: 'MIZUQI UV-Pure Compact',
    modelCode: 'MZ-UV-100 [Client Review Pending]',
    isPlaceholder: true,
    subtitle: 'Wall-Mount & Countertop UV-C + UF Municipal Water Purifier',
    description:
      'Designed for low-TDS municipal water supplies. Combines sediment filtration, activated coconut carbon, hollow-fiber ultrafiltration, and a high-output 11W UV-C quartz chamber while preserving natural minerals.',
    badge: 'UV + UF',
    image: '/images/ro-purifier.jpg',
    galleryImages: [
      '/images/ro-purifier.jpg',
      '/images/lab-testing.jpg',
      '/images/hero-purifier.jpg',
    ],
    keyFeatures: [
      '11W High-Intensity Quartz UV-C Lamp (99.99% microbial inactivation)',
      'Zero water wastage — ideal for municipal & BMC water supplies',
      'Retains natural essential minerals (Calcium & Magnesium)',
      '0.1-Micron Hollow Fiber Ultrafiltration (UF) secondary barrier',
      'Smart UV-fail audio-visual safety indicator',
    ],
    specifications: [
      { label: 'Purification Tech', value: 'Sediment + Carbon + UF + 11W UV-C [Editable]', isPlaceholder: true },
      { label: 'Recommended Input TDS', value: 'Up to 250 ppm (Municipal Water)', isPlaceholder: true },
      { label: 'Flow Rate', value: '2.0 Litres/min continuous [Editable]', isPlaceholder: true },
      { label: 'UV Lamp Life', value: '6,000 Operating Hours [Editable]', isPlaceholder: true },
      { label: 'Dimensions (W x D x H)', value: '260 x 140 x 360 mm [Editable]', isPlaceholder: true },
    ],
    maintenanceInfo:
      'Sediment and carbon cartridges recommended every 9-12 months. Quartz sleeve cleaning annually.',
    warranty: '1 Year Manufacturer Limited Warranty [Client Confirmation Required].',
    filterLife: '6,000 Litres',
    dimensions: '260 x 140 x 360 mm [Placeholder]',
    flowRate: '2.0 L/min [Placeholder]',
    powerRating: '18W [Placeholder]',
  },
  {
    id: 'mizuqi-uv-shield-pro',
    category: 'uv',
    intendedUse: ['countertop', 'residential'],
    name: 'MIZUQI UV-Shield Pro LED',
    modelCode: 'MZ-UV-250 [Client Review Pending]',
    isPlaceholder: true,
    subtitle: 'Next-Gen Mercury-Free UV-C LED + Copper-Infused Carbon Purifier',
    description:
      'Features instant-on mercury-free UV-C LED sterilization with zero warm-up delay and an antimicrobial copper-infused carbon block for crisp taste and reliable daily hydration.',
    badge: 'UV-C LED',
    image: '/images/hero-purifier.jpg',
    galleryImages: [
      '/images/hero-purifier.jpg',
      '/images/ro-purifier.jpg',
      '/images/lab-testing.jpg',
    ],
    keyFeatures: [
      'Mercury-Free Deep UV-C LED (275nm wavelength) instant disinfection',
      'Copper-Infused Activated Coconut Carbon Block',
      'Digital filter life & flow-rate OLED indicator',
      'Zero-waste eco-design with whisper-quiet operation',
      'Compact matte-white & brushed steel modern chassis',
    ],
    specifications: [
      { label: 'UV Technology', value: '275nm Deep UV-C LED Module [Editable]', isPlaceholder: true },
      { label: 'Filtration Stages', value: '4-Stage: Sediment + Copper Carbon + UF + UV-C LED', isPlaceholder: true },
      { label: 'Flow Rate', value: '2.2 Litres/min [Editable]', isPlaceholder: true },
      { label: 'Power Consumption', value: '12W Standby / Active Eco [Editable]', isPlaceholder: true },
      { label: 'Dimensions (W x D x H)', value: '240 x 155 x 380 mm [Editable]', isPlaceholder: true },
    ],
    maintenanceInfo:
      'Tool-free twist-lock filter cartridges replaced every 12 months. UV-C LED module rated for 10,000+ hours.',
    warranty: '2 Years on UV-C LED Module, 1 Year Standard [Placeholder].',
    filterLife: '7,000 Litres',
    dimensions: '240 x 155 x 380 mm [Placeholder]',
    flowRate: '2.2 L/min [Placeholder]',
    powerRating: '12W [Placeholder]',
  },
  {
    id: 'mizuqi-uv-undersink-crystal',
    category: 'uv',
    intendedUse: ['under-sink', 'residential'],
    name: 'MIZUQI UV-Crystal UnderSink',
    modelCode: 'MZ-UV-300U [Client Review Pending]',
    isPlaceholder: true,
    subtitle: 'Concealed Under-Counter UV + Dual Carbon Block System',
    description:
      'Engineered to keep kitchen countertops completely clutter-free. Installs neatly beneath the sink and pairs with a dedicated brushed stainless-steel gooseneck drinking faucet.',
    badge: 'Under-Sink UV',
    image: '/images/lab-testing.jpg',
    galleryImages: [
      '/images/lab-testing.jpg',
      '/images/ro-purifier.jpg',
    ],
    keyFeatures: [
      'Concealed under-sink footprint with 304 Stainless Steel UV Chamber',
      'Dual High-Iodine Activated Carbon Blocks for chlorine & VOC removal',
      'Includes Lead-Free Brushed SS Gooseneck Countertop Faucet',
      'Auto-flush solenoid valve prevents stagnant water buildup',
      'Quick-connect push-fit plumbing for fast installation',
    ],
    specifications: [
      { label: 'UV Chamber', value: '304 Food-Grade Stainless Steel 16W [Editable]', isPlaceholder: true },
      { label: 'Pre-Filtration', value: '5-Micron Spun + Dual Carbon Block [Editable]', isPlaceholder: true },
      { label: 'Flow Rate', value: '2.5 Litres/min [Editable]', isPlaceholder: true },
      { label: 'Operating Pressure', value: '10 - 60 PSI', isPlaceholder: true },
      { label: 'Dimensions (W x D x H)', value: '300 x 130 x 350 mm [Editable]', isPlaceholder: true },
    ],
    maintenanceInfo:
      'Annual replacement of dual carbon blocks and UV lamp recommended for peak microbial protection.',
    warranty: '1 Year Manufacturer Limited Warranty [Placeholder].',
    filterLife: '8,000 Litres',
    dimensions: '300 x 130 x 350 mm [Placeholder]',
    flowRate: '2.5 L/min [Placeholder]',
    powerRating: '20W [Placeholder]',
  },
  {
    id: 'mizuqi-uv-steel-commercial',
    category: 'uv',
    intendedUse: ['commercial', 'under-sink'],
    name: 'MIZUQI UV-Steel Commercial 50',
    modelCode: 'MZ-UV-500C [Client Review Pending]',
    isPlaceholder: true,
    subtitle: 'High-Flow Stainless Steel UV Disinfection Unit for Offices & Clinics',
    description:
      'Built for offices, restaurants, dental clinics, and commercial pantries requiring high-volume, uninterrupted UV-disinfected drinking water without storage tank delays.',
    badge: 'Commercial UV',
    image: '/images/ionization-cell.jpg',
    galleryImages: [
      '/images/ionization-cell.jpg',
      '/images/lab-testing.jpg',
    ],
    keyFeatures: [
      'Heavy-Duty SS-316L Mirror-Polished UV Reactor Chamber',
      'High-Flow 50 LPH capacity for continuous pantry & dispenser use',
      'Dual 20-inch Jumbo Sediment & CTO Carbon Pre-Filters',
      'Electronic Ballast with Hour-Counter & Lamp Failure Alarm',
      'Wall-mountable steel bracket included',
    ],
    specifications: [
      { label: 'Capacity', value: '50 Litres/Hour Continuous [Editable]', isPlaceholder: true },
      { label: 'UV Lamp Power', value: '24W High-Output Philips/Equivalent [Editable]', isPlaceholder: true },
      { label: 'Chamber Material', value: 'SS-316L Stainless Steel [Editable]', isPlaceholder: true },
      { label: 'Inlet / Outlet', value: '1/2 inch BSP Threaded [Editable]', isPlaceholder: true },
      { label: 'Dimensions (W x D x H)', value: '420 x 180 x 560 mm [Editable]', isPlaceholder: true },
    ],
    maintenanceInfo:
      'Pre-filters replaced every 6 months in commercial usage; UV lamp and quartz sleeve serviced every 12 months.',
    warranty: '1 Year Commercial Warranty [Placeholder].',
    filterLife: '15,000 Litres',
    dimensions: '420 x 180 x 560 mm [Placeholder]',
    flowRate: '50 L/hr [Placeholder]',
    powerRating: '30W [Placeholder]',
  },

  // ===========================================================================
  // RO CATEGORY — 3 PRODUCTS
  // ===========================================================================
  {
    id: 'mizuqi-ro-hydro-pure',
    category: 'ro',
    intendedUse: ['under-sink', 'residential'],
    name: 'MIZUQI HydroPure RO Elite',
    modelCode: 'MZ-RO-900 [Client Review Pending]',
    isPlaceholder: true,
    subtitle: 'Under-Sink Multi-Stage Reverse Osmosis Water Purification System',
    description:
      'Engineered for Indian municipal and borewell water conditions. Integrates spun polypropylene, high-iodine activated carbon block, 0.0001-micron RO membrane, and balanced post-mineralization.',
    badge: 'Multi-Stage RO',
    image: '/images/ro-purifier.jpg',
    galleryImages: [
      '/images/ro-purifier.jpg',
      '/images/hero-purifier.jpg',
      '/images/lab-testing.jpg',
    ],
    keyFeatures: [
      'Multi-Stage High-Rejection RO Membrane (up to 95% TDS reduction) [Editable]',
      'Dual Carbon Block for chlorine, VOC, and odor absorption',
      'Integrated High-Pressure Booster Pump with dry-run protection',
      'Smart Digital TDS In/Out monitoring display on front panel',
      'Includes Lead-Free Brushed Stainless Steel Gooseneck Faucet',
    ],
    specifications: [
      { label: 'Filtration Stages', value: '5-Stage: Sediment + Pre-Carbon + RO Membrane + Mineralizer + Post-Carbon [Editable]', isPlaceholder: true },
      { label: 'Membrane Rating', value: '75 / 100 GPD Thin Film Composite (TFC) [Editable Placeholder]', isPlaceholder: true },
      { label: 'TDS Reduction Efficiency', value: 'Up to 90-95% (verified lab tests required) [Editable]', isPlaceholder: true },
      { label: 'Operating Pressure', value: '15 - 85 PSI (Integrated Booster Pump)', isPlaceholder: true },
      { label: 'Recovery Rate', value: 'High-recovery eco-membrane [Subject to client testing]', isPlaceholder: true },
      { label: 'Dimensions (W x D x H)', value: '150 x 390 x 420 mm [Editable Placeholder]', isPlaceholder: true },
      { label: 'Tank Option', value: 'Direct flow or pressurized 8L storage tank [Editable]', isPlaceholder: true },
    ],
    maintenanceInfo:
      'Sediment & Pre-carbon filters recommended replacement every 6 months. RO membrane replacement every 18-24 months subject to raw water TDS.',
    warranty: '1 Year Standard Domestic Warranty [Client Confirmation Required].',
    filterLife: '6,000 Litres for Pre-filters / 24 Months for RO Membrane',
    dimensions: '150 x 390 x 420 mm [Placeholder]',
    flowRate: '12 - 15 Litres/hour [Placeholder]',
    powerRating: '48W (Booster Pump) [Placeholder]',
  },
  {
    id: 'mizuqi-ro-max-tankless',
    category: 'ro',
    intendedUse: ['under-sink', 'residential', 'commercial'],
    name: 'MIZUQI RO-Max Tankless 600G',
    modelCode: 'MZ-RO-1200 [Client Review Pending]',
    isPlaceholder: true,
    subtitle: 'Direct-Flow Tankless High-Recovery RO System (Up to 1.5 L/min)',
    description:
      'Eliminates bulky storage tanks and stale stored water. Delivers fresh, on-demand RO purified water directly to your tap with a high-efficiency 2:1 pure-to-drain recovery ratio.',
    badge: 'Tankless RO',
    image: '/images/hero-purifier.jpg',
    galleryImages: [
      '/images/hero-purifier.jpg',
      '/images/ro-purifier.jpg',
    ],
    keyFeatures: [
      'Tankless Direct-Flow 600 GPD High-Output RO Membrane',
      '2:1 High Pure-to-Reject Water Recovery Ratio',
      'Ultra-Slim 135mm width saves 60% under-sink cabinet space',
      'Auto-Flush technology extends membrane lifespan',
      'Real-time TDS & Filter Life LED Faucet Ring',
    ],
    specifications: [
      { label: 'Membrane Capacity', value: '600 GPD Direct-Flow TFC [Editable]', isPlaceholder: true },
      { label: 'Flow Rate', value: '1.5 Litres/min Instant [Editable]', isPlaceholder: true },
      { label: 'Recovery Ratio', value: 'Up to 65% Pure Water Recovery [Editable]', isPlaceholder: true },
      { label: 'Input TDS Limit', value: 'Up to 1,500 ppm [Editable]', isPlaceholder: true },
      { label: 'Dimensions (W x D x H)', value: '135 x 410 x 395 mm [Editable]', isPlaceholder: true },
    ],
    maintenanceInfo:
      'Composite pre-filter replaced every 6-9 months; 600 GPD membrane replaced every 24-36 months.',
    warranty: '1 Year Comprehensive Warranty [Placeholder].',
    filterLife: '8,000 Litres / 24 Months Membrane',
    dimensions: '135 x 410 x 395 mm [Placeholder]',
    flowRate: '1.5 L/min [Placeholder]',
    powerRating: '72W [Placeholder]',
  },
  {
    id: 'mizuqi-ro-alkaline-hybrid',
    category: 'ro',
    intendedUse: ['countertop', 'residential'],
    name: 'MIZUQI RO-Alkaline Hybrid',
    modelCode: 'MZ-RO-750H [Client Review Pending]',
    isPlaceholder: true,
    subtitle: '7-Stage RO + UV + Natural Mineral Alkaline Cartridge System',
    description:
      'Complete countertop/wall-mount purification for high-TDS borewell water. Purifies down to safe TDS via RO + UV, then passes water through natural calcium-magnesium mineral media for balanced pH.',
    badge: 'RO + Mineral',
    image: '/images/lab-testing.jpg',
    galleryImages: [
      '/images/lab-testing.jpg',
      '/images/ro-purifier.jpg',
    ],
    keyFeatures: [
      '7-Stage Purification: Sediment + Carbon + RO + UV + UF + Mineral + Copper',
      'TDS Controller & Remineralizer for crisp, natural-tasting water',
      '10-Litre Food-Grade Detachable Storage Tank',
      'Ideal pre-treatment partner for MIZUQI Ionizers on borewell water',
      'Zero-splash tap with child-lock hot/ambient option [Optional]',
    ],
    specifications: [
      { label: 'Purification Stages', value: '7-Stage RO + UV + Mineral Balance [Editable]', isPlaceholder: true },
      { label: 'Storage Capacity', value: '10 Litres Food-Grade ABS [Editable]', isPlaceholder: true },
      { label: 'Output pH Range', value: 'Balanced 7.5 - 8.5 pH (via Mineral Media) [Editable]', isPlaceholder: true },
      { label: 'Input TDS Limit', value: 'Up to 2,000 ppm [Editable]', isPlaceholder: true },
      { label: 'Dimensions (W x D x H)', value: '320 x 220 x 490 mm [Editable]', isPlaceholder: true },
    ],
    maintenanceInfo:
      'Annual comprehensive filter & mineral cartridge kit service recommended.',
    warranty: '1 Year Standard Warranty [Placeholder].',
    filterLife: '6,000 Litres',
    dimensions: '320 x 220 x 490 mm [Placeholder]',
    flowRate: '15 L/hr [Placeholder]',
    powerRating: '55W [Placeholder]',
  },

  // ===========================================================================
  // ALKALINE IONIZER CATEGORY — 2 MODELS
  // ===========================================================================
  {
    id: 'mizuqi-ion-prime',
    category: 'ionizer',
    intendedUse: ['countertop', 'residential'],
    name: 'MIZUQI Ion-Prime Series 7',
    modelCode: 'MZ-ION-700 [Client Review Pending]',
    isPlaceholder: true,
    subtitle: '7-Plate Precision Countertop Electrolytic Water Ionizer',
    description:
      'Precision Japanese-engineered titanium-platinum slotted electrode plates with dynamic polarity switching and intelligent digital flow control for consistent ionized water output.',
    badge: '7-Plate Ionizer',
    image: '/images/hero-purifier.jpg',
    galleryImages: [
      '/images/hero-purifier.jpg',
      '/images/ionization-cell.jpg',
      '/images/lab-testing.jpg',
    ],
    keyFeatures: [
      '7 Platinum-Coated Titanium Slotted Electrode Plates [Editable]',
      'Dual High-Density Carbon Block Pre-Filtration (0.1 Micron)',
      'Real-time Touch LCD displaying dynamic pH & ORP levels',
      'Automatic DARC (Double Automatic Reverse Cleaning) System',
      'Continuous flow sensor with auto-shutoff valve',
    ],
    specifications: [
      { label: 'Electrode Plates', value: '7 Round-Edge Platinum-Coated Titanium Mesh Plates [Editable]', isPlaceholder: true },
      { label: 'Electrolysis Inlet', value: 'Dualized Water Inlet (Stable Alkaline & Acidic Outflow)', isPlaceholder: true },
      { label: 'pH Range (Adjustable)', value: 'approx. 4.0 - 10.5 pH (depends on source water minerals)', isPlaceholder: true },
      { label: 'Estimated ORP Range', value: '-200mV to -750mV (source dependent)', isPlaceholder: true },
      { label: 'Purification Stages', value: '2-Stage Internal Composite Filtration + Multi-Plate Electrolysis', isPlaceholder: true },
      { label: 'Water Flow Rate', value: '1.5 - 2.8 Litres/min [Editable Placeholder]', isPlaceholder: true },
      { label: 'Power Supply', value: 'SMPS (50Hz–60Hz AC to High-Frequency DC, Over-Current/Voltage Auto-Block)', isPlaceholder: true },
      { label: 'Dimensions (W x D x H)', value: '310 x 145 x 370 mm [Editable Placeholder]', isPlaceholder: true },
      { label: 'Installation Type', value: 'Countertop with Diverter or Direct Under-sink Kit', isPlaceholder: true },
    ],
    maintenanceInfo:
      'Self-cleaning cycle runs after every dispensing session. Internal primary filter cartridge replacement typically recommended every 6 to 12 months based on input water TDS and volume.',
    warranty: '1 Year Manufacturer Limited Warranty on electronic components [Client Terms Pending Confirmation].',
    filterLife: 'approx. 4,000 Litres (Integrated digital counter)',
    dimensions: '310 x 145 x 370 mm [Placeholder]',
    flowRate: '1.5 - 2.8 L/min [Placeholder]',
    powerRating: '160W max (SMPS) [Placeholder]',
  },
  {
    id: 'mizuqi-ion-commercial',
    category: 'ionizer',
    intendedUse: ['commercial', 'residential'],
    name: 'MIZUQI Ion-Max Commercial 9',
    modelCode: 'MZ-ION-900C [Client Review Pending]',
    isPlaceholder: true,
    subtitle: 'Heavy-Duty 9-Plate Water Ionizer for Clinics, Studios & Large Residences',
    description:
      'High-capacity continuous electrolysis system designed for elevated daily output. Features oversized titanium mesh plates and a dedicated continuous-duty cooling radiator.',
    badge: '9-Plate Ionizer',
    image: '/images/ionization-cell.jpg',
    galleryImages: [
      '/images/ionization-cell.jpg',
      '/images/hero-purifier.jpg',
      '/images/lab-testing.jpg',
    ],
    keyFeatures: [
      '9 Heavy-Duty Platinum-Coated Titanium Mesh Plates [Editable]',
      'Expanded Flow Capacity for high-frequency daily use',
      'Multi-user preset memory profiles for water dispensing',
      'Dual safety temperature monitoring sensors',
      'Reinforced medical-grade internal fluid lines',
    ],
    specifications: [
      { label: 'Electrode Plates', value: '9 Round-Edge Platinum-Coated Titanium Mesh Plates [Editable]', isPlaceholder: true },
      { label: 'Electrolysis Inlet', value: 'Dualized Water Inlet preventing internal pressure buildup', isPlaceholder: true },
      { label: 'Electrolysis Power', value: 'SMPS High-Frequency DC (Up to 250W, Over-Voltage/Leakage Protected)', isPlaceholder: true },
      { label: 'Daily Duty Cycle', value: 'Continuous rated with passive thermal heatsink [Editable]', isPlaceholder: true },
      { label: 'Display Panel', value: '7-inch color interactive capacitive touchscreen [Editable]', isPlaceholder: true },
      { label: 'Flow Rate', value: 'Up to 3.5 Litres/min [Editable Placeholder]', isPlaceholder: true },
    ],
    maintenanceInfo:
      'Automatic acid-cleaning wash after every 30 litres dispensed. Annual deep citric acid descaling service recommended.',
    warranty: '2 Year Comprehensive Commercial Warranty [Client Confirmation Required].',
    filterLife: '6,000 Litres dual filter set',
    dimensions: '350 x 170 x 410 mm [Placeholder]',
    flowRate: '3.5 L/min [Placeholder]',
    powerRating: '250W [Placeholder]',
  },
];
