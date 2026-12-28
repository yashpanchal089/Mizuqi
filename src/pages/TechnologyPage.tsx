import React, { useState } from 'react';
import {
  Layers,
  Zap,
  Activity,
  ShieldCheck,
  CheckCircle,
  Info,
  Sliders,
  Microscope
} from 'lucide-react';
import {
  TREATMENT_STAGES,
  EXPLODED_HOTSPOTS,
  PH_SCALE_DATA
} from '../data/technology';
import type { ExplodedComponentHotspot } from '../data/technology';

export const TechnologyPage: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('stage-1-sediment');
  const [activeHotspot, setActiveHotspot] = useState<ExplodedComponentHotspot>(EXPLODED_HOTSPOTS[0]);
  const [selectedPh, setSelectedPh] = useState<number>(9.5);
  const [simulatedTds, setSimulatedTds] = useState<number>(350);

  const currentStage = TREATMENT_STAGES.find((s) => s.id === activeStageId) || TREATMENT_STAGES[0];
  const currentPhInfo = PH_SCALE_DATA.find((p) => p.ph === selectedPh) || PH_SCALE_DATA[3];

  // Helper for TDS interpretation
  const getTdsInterpretation = (tds: number) => {
    if (tds < 50) {
      return {
        level: 'Extremely Low Mineral (Demineralized)',
        color: 'text-amber-700',
        advice: 'Produced by intense RO without remineralization. May taste flat or slightly acidic. Post-mineral cartridge recommended to restore culinary balance.'
      };
    } else if (tds <= 150) {
      return {
        level: 'Optimal Drinking & Ionization Balance',
        color: 'text-emerald-700',
        advice: 'Clean, palatable drinking water with sufficient electrolyte presence for stable electrolysis ionization.'
      };
    } else if (tds <= 300) {
      return {
        level: 'Good Mineral Presence',
        color: 'text-sky-700',
        advice: 'Acceptable drinking range. Typical of high-quality municipal supplies with natural mineral content.'
      };
    } else if (tds <= 600) {
      return {
        level: 'Elevated Hardness / Dissolved Solids',
        color: 'text-amber-700',
        advice: 'May leave light scale on cookware. RO pre-filtration strongly advised before running through an ionizer to prevent plate scaling.'
      };
    } else {
      return {
        level: 'High TDS / Brackish Borewell Condition',
        color: 'text-rose-700',
        advice: 'Heavy mineral concentration. Multi-stage Reverse Osmosis with high-pressure booster pump is essential to bring TDS down to acceptable levels.'
      };
    }
  };

  const tdsInfo = getTdsInterpretation(simulatedTds);

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-8 max-w-7xl mx-auto space-y-20 bg-transparent">
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3.5 py-1.5 rounded-full border border-sky-200">
          <Microscope className="w-3.5 h-3.5 text-sky-600" />
          <span>Water Science &amp; Engineering</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-sky-950 tracking-tight">
          How Water Purification &amp; Ionization Actually Work
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
          Clear scientific principles without medical exaggerations. Learn how physical depth filtration, molecular separation, and electrochemical dissociation work together.
        </p>

        {/* Core Scientific Principle Alert */}
        <div className="p-4 rounded-xl bg-sky-50 border border-sky-200 text-xs text-slate-700 flex items-start gap-3 text-left max-w-2xl mx-auto shadow-xs">
          <ShieldCheck className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-semibold text-sky-950">Scientific Baseline Rule: </span>
            <span className="text-slate-600">
              Purification removes contaminants (lead, rust, chlorine, bacteria, excess salts). Ionization alters electrochemical properties (pH, ORP, dissolved hydrogen). Neither pH nor TDS alone establishes whether water is safe to drink.
            </span>
          </div>
        </div>
      </div>

      {/* =========================================================================
          SECTION 1: INTERACTIVE WATER-FLOW TREATMENT STAGES
      ========================================================================= */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950 flex items-center justify-center gap-2">
            <Layers className="w-6 h-6 text-sky-600" />
            <span>Interactive Multi-Stage Treatment Flow</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Click through each physical stage to inspect the exact filtration mechanism and components used in MIZUQI models.
          </p>
        </div>

        {/* Stage Timeline Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {TREATMENT_STAGES.map((stage) => {
            const isSelected = activeStageId === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={`p-3.5 rounded-xl border text-left transition-all relative overflow-hidden ${
                  isSelected
                    ? 'bg-sky-50/80 border-sky-500 shadow-sm -translate-y-1'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-sky-100 text-sky-800 font-semibold">
                    Stage {stage.stepNumber}
                  </span>
                  <span
                    className={`text-[9px] uppercase font-semibold ${
                      stage.category === 'Ionization' ? 'text-blue-700' : 'text-slate-600'
                    }`}
                  >
                    {stage.category}
                  </span>
                </div>
                <div className="font-bold text-xs text-sky-950 line-clamp-2 leading-tight">
                  {stage.name}
                </div>
                {isSelected && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-sky-600" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Stage Deep-Dive Card */}
        <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-md space-y-6 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <div className="text-xs font-mono text-sky-700 font-semibold mb-1">
                STEP {currentStage.stepNumber} OF 6 &bull; {currentStage.category.toUpperCase()} PROCESS
              </div>
              <h3 className="text-2xl font-extrabold text-sky-950">{currentStage.name}</h3>
              <p className="text-sm text-sky-800 font-medium mt-1">{currentStage.shortDesc}</p>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <span className="text-slate-500 block text-[10px] uppercase font-mono">Rating / Microns</span>
              <span className="text-sky-950 font-bold">{currentStage.porosityOrRating}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Scientific Mechanism */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-950 mb-2">
                  Scientific Mechanism:
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                  {currentStage.scientificMechanism}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-950 mb-2">
                  Key Component Materials:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  {currentStage.keyComponents.map((comp, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 border border-slate-100">
                      <CheckCircle className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Target Contaminants & Maintenance */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-sky-950 mb-2">
                  Target Contaminants Removed:
                </h4>
                <div className="space-y-1.5 text-xs text-slate-700">
                  {currentStage.whatItRemoves.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-2 p-2 rounded-lg bg-emerald-50 border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                      <span className="text-emerald-900 font-medium">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs space-y-1">
                <span className="text-sky-900 font-semibold block">Maintenance &amp; Service Note:</span>
                <p className="text-slate-600">{currentStage.maintenanceNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: CLICKABLE EXPLODED-VIEW COMPONENT HOTSPOTS
      ========================================================================= */}
      <section className="space-y-8 pt-8 border-t border-slate-200">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
            <Zap className="w-3.5 h-3.5 text-sky-600" />
            <span>Interactive Engineering Hotspots</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
            Exploded Anatomy of MIZUQI Ionization &amp; Control
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Click on any highlighted engineering module below to examine its metallurgical composition, fluid mechanics, and electrical regulation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Visual with interactive hotspot pins */}
          <div className="lg:col-span-7 relative">
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-xl bg-slate-100">
              <img
                src="/images/ionization-cell.jpg"
                alt="Exploded View of MIZUQI Electrolytic Cell and Flow Architecture"
                className="w-full h-auto object-cover"
              />

              {/* Hotspot Pins */}
              {EXPLODED_HOTSPOTS.map((spot, i) => {
                const isActive = activeHotspot.id === spot.id;
                return (
                  <button
                    key={spot.id}
                    onClick={() => setActiveHotspot(spot)}
                    style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 rounded-full transition-all group z-20 ${
                      isActive
                        ? 'bg-sky-600 text-white scale-125 shadow-md'
                        : 'bg-white/95 text-sky-900 border border-sky-300 hover:scale-110 shadow-xs'
                    }`}
                    aria-label={spot.name}
                  >
                    <span className="w-3 h-3 flex items-center justify-center font-bold text-[10px]">
                      {i + 1}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="text-[11px] text-slate-500 text-center mt-2 font-mono">
              Click pins 1 through 5 to inspect components
            </div>
          </div>

          {/* Active Hotspot Inspector Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-md space-y-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-wider text-sky-800 px-2 py-0.5 rounded bg-sky-100 border border-sky-200 font-semibold">
                  {activeHotspot.category}
                </span>
                <h3 className="text-xl font-bold text-sky-950 mt-2">{activeHotspot.name}</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-slate-500 block font-semibold">Material Grade:</span>
                  <span className="text-sky-900 font-semibold">{activeHotspot.material}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-slate-500 block font-semibold">Engineering Function:</span>
                  <span className="text-slate-700 leading-relaxed">{activeHotspot.function}</span>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                  <span className="text-slate-500 block font-semibold">Technical Specification:</span>
                  <span className="text-slate-800 font-mono text-[11px] font-medium">{activeHotspot.engineeringSpec}</span>
                </div>
              </div>

              {/* Quick Component Switcher List */}
              <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                {EXPLODED_HOTSPOTS.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveHotspot(s)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-colors ${
                      activeHotspot.id === s.id
                        ? 'bg-sky-600 text-white font-bold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    #{idx + 1} {s.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: EDUCATIONAL PH SCALE EXPLORER
      ========================================================================= */}
      <section className="space-y-8 pt-8 border-t border-slate-200">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
            <Activity className="w-3.5 h-3.5 text-sky-600" />
            <span>Understanding Water Chemistry</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
            The Scientific pH Continuum
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Water ionization adjusts pH by generating hydrogen and hydroxide ion ratios. Different pH levels serve distinct culinary, hygiene, and hydration purposes.
          </p>
        </div>

        {/* pH Level Buttons Slider Bar */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {PH_SCALE_DATA.map((item) => {
              const isSelected = selectedPh === item.ph;
              return (
                <button
                  key={item.ph}
                  onClick={() => setSelectedPh(item.ph)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    isSelected
                      ? 'border-sky-500 bg-white shadow-sm scale-102'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="text-xl font-extrabold" style={{ color: item.color }}>
                    pH {item.ph.toFixed(1)}
                  </div>
                  <div className="text-[11px] text-slate-700 font-semibold truncate mt-0.5">
                    {item.label}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active pH Detailed Card */}
          <div className="p-6 rounded-xl bg-white border border-slate-200 space-y-4 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <span
                  className="w-4 h-4 rounded-full shrink-0"
                  style={{ backgroundColor: currentPhInfo.color }}
                />
                <h3 className="text-xl font-bold text-sky-950">
                  pH {currentPhInfo.ph.toFixed(1)} &bull; {currentPhInfo.label}
                </h3>
              </div>
              <span className="text-xs font-mono uppercase text-sky-800 px-2 py-0.5 rounded bg-sky-100 border border-sky-200 font-semibold">
                {currentPhInfo.category}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-slate-500 font-semibold block">Characteristics:</span>
                <p className="text-slate-700">{currentPhInfo.description}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 space-y-1">
                <span className="text-sky-900 font-semibold block">Recommended Use:</span>
                <p className="text-slate-800">{currentPhInfo.recommendedUse}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
                <span className="text-slate-500 font-semibold block">Scientific Reality:</span>
                <p className="text-slate-700">{currentPhInfo.scientificFact}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: TDS SLIDER & WATER QUALITY GUIDE
      ========================================================================= */}
      <section className="space-y-8 pt-8 border-t border-slate-200">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 bg-sky-50 px-3 py-1 rounded-full border border-sky-200">
            <Sliders className="w-3.5 h-3.5 text-sky-600" />
            <span>Total Dissolved Solids (TDS) Guide</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
            What Does Your TDS Number Really Mean?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Drag the slider to understand how incoming tap or borewell TDS levels impact water taste, mineral content, and purifier selection in India.
          </p>
        </div>

        <div className="max-w-3xl mx-auto bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-md space-y-6">
          {/* Interactive Slider */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-600">
              <span className="font-semibold text-slate-800">Simulated Raw Water TDS:</span>
              <span className="text-2xl font-mono font-extrabold text-sky-700">
                {simulatedTds} <span className="text-xs font-normal text-slate-500">ppm (mg/L)</span>
              </span>
            </div>

            <input
              type="range"
              min="20"
              max="1200"
              step="10"
              value={simulatedTds}
              onChange={(e) => setSimulatedTds(Number(e.target.value))}
              className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
            />

            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>20 ppm (Pure RO)</span>
              <span>150 ppm (Ideal)</span>
              <span>500 ppm (WHO Limit)</span>
              <span>1200 ppm (Borewell)</span>
            </div>
          </div>

          {/* Dynamic Analysis Box */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-sky-950 uppercase tracking-wider">
                Water Assessment:
              </span>
              <span className={`text-xs font-bold ${tdsInfo.color}`}>{tdsInfo.level}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">{tdsInfo.advice}</p>
          </div>

          {/* Scientific Disclaimer */}
          <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2">
            <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
            <p>
              TDS meters measure conductivity, not biological safety. A low TDS water could still harbor pathogens if not UV-treated; conversely, mineral-rich mountain spring water naturally has moderate TDS. MIZUQI pairs RO filtration with balanced mineralization to give you clean, mineral-retained hydration.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
