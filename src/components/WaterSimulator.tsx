import React, { useState } from 'react';
import { Sparkles, Droplets, Zap, Activity, ArrowRight } from 'lucide-react';

interface WaterSimulatorProps {
  onOpenDemoModal: () => void;
}

const WATER_MODES = [
  {
    id: 'tap',
    label: 'Ordinary Tap Water',
    ph: '7.1 pH',
    orp: '+250 mV',
    h2: '0 ppb',
    minerals: 'Unfiltered / Chlorine Traces',
    liquidClass: 'from-amber-200/80 via-slate-200/70 to-amber-100/80',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    bubbles: 2,
    description:
      'Municipal tap water often carries residual chlorine, pipe sediments, and an oxidizing positive ORP (+250 mV).',
  },
  {
    id: 'ro',
    label: 'Standard RO Water',
    ph: '6.4 pH',
    orp: '+200 mV',
    h2: '0 ppb',
    minerals: 'Stripped (Low TDS)',
    liquidClass: 'from-slate-200/80 via-sky-100/70 to-slate-100/80',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-300',
    bubbles: 4,
    description:
      'Standard RO removes contaminants but also strips natural Calcium & Magnesium, leaving mildly acidic, oxidizing water.',
  },
  {
    id: 'mizuqi',
    label: 'MIZUQI Ionized (9.5 pH)',
    ph: '9.5 pH',
    orp: '-400 mV',
    h2: '1,200+ ppb H₂',
    minerals: 'Ca²⁺, Mg²⁺, K⁺ Enriched',
    liquidClass: 'from-cyan-400/85 via-sky-500/80 to-blue-600/85',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    bubbles: 18,
    description:
      'Freshly electrolyzed across platinum-titanium plates—rich in dissolved molecular hydrogen (H₂) micro-bubbles, negative ORP, and bio-available minerals.',
  },
] as const;

export const WaterSimulator: React.FC<WaterSimulatorProps> = ({ onOpenDemoModal }) => {
  const [modeId, setModeId] = useState<'tap' | 'ro' | 'mizuqi'>('mizuqi');
  const active = WATER_MODES.find((m) => m.id === modeId) || WATER_MODES[2];

  return (
    <section className="py-16 px-4 sm:px-8 max-w-7xl mx-auto">
      <div className="rounded-3xl bg-gradient-to-br from-sky-50 via-white to-blue-50/70 border border-sky-200/80 p-6 sm:p-10 shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Interactive Glass Visualizer */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="relative w-56 h-72 rounded-b-[2.5rem] rounded-t-2xl border-4 border-sky-200/90 bg-white/70 backdrop-blur-md shadow-xl overflow-hidden flex flex-col justify-end">
              {/* Animated Liquid Fill */}
              <div
                className={`relative w-full transition-all duration-700 bg-gradient-to-b ${active.liquidClass}`}
                style={{ height: modeId === 'mizuqi' ? '82%' : modeId === 'ro' ? '74%' : '68%' }}
              >
                {/* Animated Top Wave */}
                <div className="absolute -top-4 left-0 w-[200%] h-6 overflow-hidden">
                  <svg
                    className="w-full h-full animate-water-wave text-white/40"
                    viewBox="0 0 1200 120"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,40 C150,90 350,0 600,50 C850,100 1050,10 1200,40 L1200,120 L0,120 Z"
                      fill="currentColor"
                    />
                  </svg>
                </div>

                {/* Rising H2 Micro-Bubbles inside Glass */}
                {Array.from({ length: active.bubbles }).map((_, idx) => (
                  <span
                    key={`${modeId}-${idx}`}
                    className="absolute bottom-2 rounded-full bg-white/80 border border-white animate-bubble-rise"
                    style={{
                      width: `${4 + (idx % 4) * 2}px`,
                      height: `${4 + (idx % 4) * 2}px`,
                      left: `${8 + ((idx * 17) % 82)}%`,
                      animationDelay: `${(idx * 0.25) % 2.4}s`,
                      animationDuration: `${2.2 + (idx % 3) * 0.7}s`,
                    }}
                  />
                ))}

                {/* Center Glass Readout */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                  <span
                    className={`text-2xl font-extrabold ${
                      modeId === 'mizuqi' ? 'text-white drop-shadow-sm' : 'text-sky-950'
                    }`}
                  >
                    {active.ph}
                  </span>
                  <span
                    className={`text-xs font-bold mt-0.5 ${
                      modeId === 'mizuqi' ? 'text-cyan-100' : 'text-slate-600'
                    }`}
                  >
                    {active.orp} ORP
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 text-xs font-semibold text-slate-600 flex items-center gap-1.5">
              <Droplets className="w-3.5 h-3.5 text-sky-700" />
              <span>Interactive Water Glass Visualizer</span>
            </div>
          </div>

          {/* Right: Controls & Metrics */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700 bg-white px-3 py-1 rounded-full border border-sky-200">
                <Sparkles className="w-3.5 h-3.5 text-sky-600" />
                <span>See the Difference in Every Glass</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-sky-950">
                Compare Tap, Standard RO &amp; MIZUQI Ionized Water
              </h2>
            </div>

            {/* Mode Selector Pills */}
            <div className="flex flex-wrap gap-2">
              {WATER_MODES.map((mode) => (
                <button
                  type="button"
                  key={mode.id}
                  onClick={() => setModeId(mode.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                    modeId === mode.id
                      ? 'bg-sky-700 text-white border-sky-700 shadow-md'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-sky-300'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>

            {/* Live Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'pH Level', val: active.ph, icon: Droplets },
                { label: 'ORP Potential', val: active.orp, icon: Zap },
                { label: 'Dissolved H₂', val: active.h2, icon: Sparkles },
                { label: 'Minerals', val: active.minerals, icon: Activity },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-1"
                >
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-slate-500">
                    <stat.icon className="w-3 h-3 text-sky-600" />
                    <span>{stat.label}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold text-sky-950">
                    {stat.val}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{active.description}</p>

            <button
              type="button"
              onClick={onOpenDemoModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-blue-700 to-sky-700 hover:from-blue-800 hover:to-sky-800 shadow-md transition-all"
            >
              <span>Test Your Own Tap Water Free</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
