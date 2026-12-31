import React, { useState } from 'react';
import {
  Box,
  Layers,
  Droplets,
  Zap,
  CheckCircle2,
  ArrowRight,
  Rotate3d,
} from 'lucide-react';
import type { ProductCategory } from '../data/products';

interface Product3DShowcaseProps {
  onNavigate: (page: string, category?: ProductCategory | 'all') => void;
  onOpenDemoModal: (productName?: string) => void;
}

const SHOWCASE_MODELS = [
  {
    id: 'ionizer' as ProductCategory,
    tabLabel: 'Alkaline Ionizer (3D)',
    name: 'MIZUQI Ion-Prime Series 7',
    subtitle: '7 Round-Edge Platinum-Titanium Mesh Plates',
    image: '/images/hero-purifier.jpg',
    practicalSpecs: [
      { label: 'Ideal Input TDS', value: '50 – 250 ppm (or post-RO mineral)' },
      { label: 'Output pH Range', value: '3.0 to 12.0 pH (7.5–9.5 Drinking)' },
      { label: 'ORP Antioxidant', value: '-200 mV to -750 mV (Fresh H₂)' },
      { label: 'Power System', value: 'High-Freq SMPS + Auto Safety Cut' },
    ],
    layers: [
      { title: 'Layer 01 • Pre-Carbon & Sediment', desc: 'Removes chlorine, odor & particulates' },
      { title: 'Layer 02 • Dualized Water Inlet', desc: 'Prevents internal pressure buildup' },
      { title: 'Layer 03 • Pt-Ti Mesh Chamber', desc: 'Splits water into OH⁻ & H⁺ streams' },
    ],
  },
  {
    id: 'ro' as ProductCategory,
    tabLabel: 'RO System (3D)',
    name: 'MIZUQI RO-Max Tankless 600G',
    subtitle: 'Direct-Flow 0.0001μm High-Recovery RO',
    image: '/images/ro-purifier.jpg',
    practicalSpecs: [
      { label: 'Ideal Input TDS', value: '300 – 2,000 ppm (Borewell/Tanker)' },
      { label: 'Filtration Rating', value: '0.0001 Micron TFC Membrane' },
      { label: 'Flow Capacity', value: '1.5 Litres/min Tankless Direct' },
      { label: 'Mineral Balance', value: 'Post-RO Ca²⁺ & Mg²⁺ Cartridge' },
    ],
    layers: [
      { title: 'Layer 01 • Spun & CTO Carbon', desc: 'Protects membrane from silt & chlorine' },
      { title: 'Layer 02 • 600 GPD RO Core', desc: 'Rejects heavy metals & excess salts' },
      { title: 'Layer 03 • Mineral Polisher', desc: 'Restores crisp natural culinary taste' },
    ],
  },
  {
    id: 'uv' as ProductCategory,
    tabLabel: 'UV Purifier (3D)',
    name: 'MIZUQI UV-Shield Pro LED',
    subtitle: 'Mercury-Free 275nm Deep UV-C Disinfection',
    image: '/images/lab-testing.jpg',
    practicalSpecs: [
      { label: 'Ideal Input TDS', value: 'Up to 250 ppm (Municipal Supply)' },
      { label: 'Disinfection Tech', value: '275nm Deep UV-C LED + 0.1μm UF' },
      { label: 'Water Wastage', value: '0% (Zero Drain Loss)' },
      { label: 'Minerals Retained', value: '100% Natural Ca, Mg & Potassium' },
    ],
    layers: [
      { title: 'Layer 01 • Copper-Carbon Block', desc: 'Adsorbs VOCs, pesticides & chlorine' },
      { title: 'Layer 02 • 0.1μm Hollow Fiber UF', desc: 'Physical barrier against cysts' },
      { title: 'Layer 03 • UV-C LED Reactor', desc: 'Instant 99.99% microbial inactivation' },
    ],
  },
];

export const Product3DShowcase: React.FC<Product3DShowcaseProps> = ({
  onNavigate,
  onOpenDemoModal,
}) => {
  const [selectedId, setSelectedId] = useState<ProductCategory>('ionizer');
  const [tilt, setTilt] = useState({ rx: 6, ry: -10 });
  const [exploded, setExploded] = useState(false);

  const active =
    SHOWCASE_MODELS.find((m) => m.id === selectedId) || SHOWCASE_MODELS[0];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 18).toFixed(2)),
      ry: Number((px * 22).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 6, ry: -10 });
  };

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
          <Rotate3d className="w-3.5 h-3.5 text-sky-600" />
          <span>Interactive 3D Product &amp; Water Architecture</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-sky-950">
          Practical Water Science in 3D Perspective
        </h2>
        <p className="text-xs sm:text-sm text-slate-600">
          Move your cursor over the 3D stage (or tap <strong>Explode 3D Layers</strong>) to inspect internal filtration, electrolysis, and real-world water specs.
        </p>

        {/* Category Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
          {SHOWCASE_MODELS.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedId(m.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all border ${
                selectedId === m.id
                  ? 'bg-sky-700 text-white border-sky-700 shadow-md'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
              }`}
            >
              {m.tabLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center bg-gradient-to-br from-slate-50 via-white to-sky-50/60 rounded-3xl border border-slate-200 p-5 sm:p-8 lg:p-10 shadow-sm overflow-hidden">
        {/* Left: Interactive 3D Stage */}
        <div className="lg:col-span-6 flex flex-col items-center space-y-5">
          <div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="w-full max-w-md py-6 flex items-center justify-center cursor-grab active:cursor-grabbing"
            style={{ perspective: '1200px' }}
          >
            <div
              className="relative w-full rounded-3xl bg-white border-2 border-sky-200 shadow-2xl p-4 transition-transform duration-200 ease-out"
              style={{
                transformStyle: 'preserve-3d',
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              }}
            >
              {/* Main 3D Product Image */}
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src={active.image}
                  alt={active.name}
                  width={640}
                  height={480}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-sky-900/25 via-transparent to-cyan-300/20 pointer-events-none" />
              </div>

              {/* Floating 3D Layer Badges (Z-translated) */}
              <div
                className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 transition-transform duration-500"
                style={{
                  transform: exploded ? 'translateZ(42px) translateY(4px)' : 'translateZ(18px)',
                }}
              >
                {active.layers.map((layer) => (
                  <div
                    key={layer.title}
                    className="p-2.5 rounded-xl bg-sky-50/95 backdrop-blur-md border border-sky-200 shadow-md"
                  >
                    <div className="text-[10px] font-extrabold text-sky-900">
                      {layer.title}
                    </div>
                    <div className="text-[10px] text-slate-600 leading-snug mt-0.5">
                      {layer.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              onClick={() => setExploded((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                exploded
                  ? 'bg-sky-600 text-white border-sky-600 shadow-sm'
                  : 'bg-white text-sky-800 border-sky-200 hover:bg-sky-50'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{exploded ? 'Collapse 3D Layers' : 'Explode 3D Layers'}</span>
            </button>
            <span className="text-[11px] text-slate-500 flex items-center gap-1">
              <Box className="w-3.5 h-3.5 text-sky-600" />
              Hover card to tilt in 3D
            </span>
          </div>
        </div>

        {/* Right: Practical Water & Product Specs */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-sky-700">
              Featured {active.id.toUpperCase()} Architecture
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-sky-950 mt-1">
              {active.name}
            </h3>
            <p className="text-sm text-sky-800 font-medium mt-0.5">{active.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {active.practicalSpecs.map((spec) => (
              <div
                key={spec.label}
                className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-sky-600" />
                  {spec.label}
                </div>
                <div className="text-xs sm:text-sm font-bold text-sky-950">{spec.value}</div>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-900">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              <strong>Practical Recommendation:</strong> Always match your purifier to your tap TDS. Under 250 ppm suits UV or Ionizer directly; above 350 ppm requires RO pre-filtration.
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('products', active.id)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-700 to-sky-700 hover:from-blue-800 hover:to-sky-800 shadow-md transition-all"
            >
              <span>View {active.id.toUpperCase()} Range</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onOpenDemoModal(active.name)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-sky-800 bg-white border border-sky-200 hover:bg-sky-50 transition-all"
            >
              <Zap className="w-4 h-4 text-sky-600" />
              <span>Book Demo for This Unit</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
